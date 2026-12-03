import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  AssetsManifestSchema,
  OverrideSchema,
  RuntimeRegistrySchema,
  SharedOverrideSchema,
  UtilitiesRegistrySchema,
  type Manifest,
  type Override,
  type SharedOverride,
} from '../../src/docs/schema/index.ts';
import { BUNDLES, validateAssetsMetadata } from './assets.ts';
import { components } from './components.ts';
import { matchScopedRules } from './extract-css.ts';
import { loadUtilityCategories, validateCategoryCoverage } from './extract-utilities.ts';
import {
  contributingBases,
  factKeys,
  publicItems,
  repeatsName,
  resolveDescription,
  type DescriptionSection,
  type Facts,
} from './resolve.ts';
import {
  docsDir,
  isDeprecatedComponent,
  parseDocsCli,
  readJsonFile,
  registryDir,
  repoRoot,
  writeJsonFile,
} from './util.ts';
import { validateBundle } from './validate-bundle.ts';
import { validateContent } from './validate-content.ts';

export interface Issue {
  level: 'error' | 'warning';
  component: string;
  rule: string;
  message: string;
}

export interface ValidateInput {
  id: string;
  facts: Facts;
  override: Override | null;
  shared: SharedOverride[];
  allIds: string[];
  deprecatedIds?: string[];
  scopedRuleCount: number;
  sourceText?: string;
}

const SECTIONS: DescriptionSection[] = [
  'attributes',
  'parts',
  'i18n',
  'icons',
  'events',
  'methods',
  'dataHooks',
  'children',
  'aria',
  'cssClasses',
  'cssVars',
];

export function validateComponent(input: ValidateInput): Issue[] {
  const { id, facts, override, shared, allIds, deprecatedIds = [], scopedRuleCount, sourceText } = input;
  const deprecatedSet = new Set(deprecatedIds);
  const isSelfDeprecated = override?.status === 'deprecated';
  const issues: Issue[] = [];
  const add = (level: Issue['level'], rule: string, message: string) =>
    issues.push({ level, component: id, rule, message });

  if (!override) {
    add('error', 'missing-override', `${docsDir}/overrides/${id}.json does not exist`);
  } else {
    const parsed = OverrideSchema.safeParse(override);
    if (!parsed.success) {
      add('error', 'override-schema', JSON.stringify(parsed.error.issues));
    }
  }

  for (const base of shared) {
    const parsed = SharedOverrideSchema.safeParse(base);
    if (!parsed.success) {
      add('error', 'shared-schema', `${base.base}: ${JSON.stringify(parsed.error.issues)}`);
    }
  }

  const sharedBases = new Set(shared.map(s => s.base));
  for (const base of contributingBases(facts)) {
    if (!sharedBases.has(base)) {
      add('error', 'missing-shared', `base "${base}" contributes API but ${docsDir}/overrides/_shared/${base}.json is missing`);
    }
  }

  const keys = factKeys(facts);
  const eventSuffixes = new Set(facts.events.map(e => e.name.split(':').slice(1).join(':')));

  if (override?.descriptions) {
    for (const section of SECTIONS) {
      const map = override.descriptions[section];
      if (!map) continue;
      for (const key of Object.keys(map)) {
        if (!keys[section].has(key)) {
          add('error', 'stale-key', `override descriptions.${section} key "${key}" does not exist in extracted facts`);
        }
      }
    }
  }

  for (const base of shared) {
    for (const section of SECTIONS) {
      const map = base.descriptions?.[section];
      if (!map) continue;
      for (const key of Object.keys(map)) {
        const exists = section === 'events' ? eventSuffixes.has(key) : keys[section].has(key);
        if (!exists) {
          add('error', 'stale-shared-key', `_shared/${base.base}.json descriptions.${section} key "${key}" does not exist in ${id} facts`);
        }
      }
    }
  }

  for (const item of publicItems(facts)) {
    const description = resolveDescription(override, shared, item.section, item.key, item.sharedKey);
    if (description === '') {
      add('error', 'missing-description', `${item.section} "${item.key}" has no description after resolution`);
    } else if (repeatsName(item.key, description)) {
      add('warning', 'description-repeats-name', `${item.section} "${item.key}" description only repeats the name`);
    }
  }

  for (const v of facts.cssVars) {
    if (!v.scope) {
      add('error', 'missing-scope', `cssVar "${v.name}" has no resolved scope`);
    }
  }

  if (facts.sources.css.length > 0 && scopedRuleCount === 0) {
    add('error', 'css-selectors-empty', `sources.cssSelectors match zero rules in ${facts.sources.css.join(', ')}`);
  }

  for (const related of override?.related ?? []) {
    if (!allIds.includes(related)) {
      add('error', 'unknown-related', `related id "${related}" does not exist`);
    } else if (!isSelfDeprecated && deprecatedSet.has(related)) {
      add(
        'error',
        'deprecated-related',
        `related id "${related}" is deprecated and excluded from docs`,
      );
    }
  }

  for (const [attrName, tokens] of Object.entries(override?.attributeTokens ?? {})) {
    const attr = facts.attributes.find(a => a.name === attrName);
    if (!attr) continue;
    if (attr.type !== 'string') {
      add('warning', 'tokens-non-string', `attributeTokens set on non-string attribute "${attrName}"`);
    }
    if (sourceText) {
      for (const t of tokens) {
        const present =
          sourceText.includes(`'${t.token}'`) || sourceText.includes(`"${t.token}"`);
        if (!present) {
          add('warning', 'tokens-unverified', `token "${t.token}" of "${attrName}" has no matching string literal in source`);
        }
      }
    }
  }

  return issues;
}

export function validateUtilities(): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Issue['level'], rule: string, message: string) =>
    issues.push({ level, component: 'utilities', rule, message });

  const categoryMap = loadUtilityCategories();
  const coverage = validateCategoryCoverage(categoryMap);
  for (const name of coverage.uncategorized) {
    add('error', 'uncategorized-utility', `CSS utility "${name}" is not mapped in ${docsDir}/utilities/categories.json`);
  }
  for (const name of coverage.stale) {
    add('error', 'stale-utility', `categories.json maps "${name}" which has no CSS file`);
  }
  for (const name of coverage.duplicate) {
    add('error', 'duplicate-utility', `categories.json lists "${name}" more than once`);
  }

  const extractedPath = `${registryDir}/extracted/utilities.json`;
  if (!existsSync(join(repoRoot, extractedPath))) {
    add('error', 'not-extracted', `${extractedPath} missing — run npm run docs:extract`);
    return issues;
  }

  const parsed = UtilitiesRegistrySchema.safeParse(readJsonFile<unknown>(extractedPath));
  if (!parsed.success) {
    add('error', 'utilities-schema', JSON.stringify(parsed.error.issues));
  }

  return issues;
}

export function validateRuntime(): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Issue['level'], rule: string, message: string) =>
    issues.push({ level, component: 'runtime', rule, message });

  const extractedPath = `${registryDir}/extracted/runtime.json`;
  if (!existsSync(join(repoRoot, extractedPath))) {
    add('error', 'not-extracted', `${extractedPath} missing — run npm run docs:extract`);
    return issues;
  }

  const parsed = RuntimeRegistrySchema.safeParse(readJsonFile<unknown>(extractedPath));
  if (!parsed.success) {
    add('error', 'runtime-schema', JSON.stringify(parsed.error.issues));
    return issues;
  }

  const r = parsed.data;
  for (const item of r.api) {
    if (!item.description) add('error', 'missing-description', `api "${item.name}" has no description in _runtime.json`);
  }
  for (const plugin of r.plugins) {
    if (!plugin.description) add('error', 'missing-description', `plugin "${plugin.name}" has no description in _runtime.json`);
  }
  for (const hook of r.pluginHooks) {
    if (!hook.description) add('error', 'missing-description', `pluginHook "${hook.name}" has no description in _runtime.json`);
  }
  for (const field of r.ruleFields) {
    if (!field.description) add('error', 'missing-description', `ruleField "${field.name}" has no description in _runtime.json`);
  }
  for (const ev of r.events) {
    if (!ev.description) add('error', 'missing-description', `event "${ev.name}" has no description in _runtime.json`);
  }

  return issues;
}

export function validateAssets(): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Issue['level'], rule: string, message: string) =>
    issues.push({ level, component: 'assets', rule, message });

  const metaCheck = validateAssetsMetadata();
  for (const key of metaCheck.missing) {
    add('error', 'missing-bundle-meta', `BUNDLES entry "${key}" is missing from ${docsDir}/assets/bundles.json`);
  }
  for (const key of metaCheck.stale) {
    add('error', 'stale-bundle-meta', `${docsDir}/assets/bundles.json has "${key}" which is not in BUNDLES`);
  }

  const assetsPath = `${registryDir}/data/assets.json`;
  if (!existsSync(join(repoRoot, assetsPath))) {
    add('error', 'missing-assets-manifest', `${assetsPath} missing — run npm run docs:build`);
    return issues;
  }

  const parsed = AssetsManifestSchema.safeParse(readJsonFile<unknown>(assetsPath));
  if (!parsed.success) {
    add('error', 'assets-schema', JSON.stringify(parsed.error.issues));
    return issues;
  }

  const pkg = readJsonFile<{ version: string }>('package.json');
  const assets = parsed.data;

  if (assets.version !== pkg.version) {
    add('error', 'version-mismatch', `assets.json version "${assets.version}" does not match package.json "${pkg.version}"`);
  }
  if (!assets.cdnBase.includes(`@${pkg.version}/dist`)) {
    add('error', 'cdn-version-mismatch', `assets.json cdnBase "${assets.cdnBase}" does not reference @${pkg.version}`);
  }

  const bundleDiskPaths = new Set(BUNDLES.map(b => b.diskPath));
  for (const css of assets.css) {
    if (!existsSync(join(repoRoot, 'dist', css.path))) {
      add('error', 'missing-dist-css', `dist/${css.path} does not exist`);
    }
  }
  for (const js of [...assets.js.head, ...assets.js.body]) {
    const distPath = `dist/${js.path}`;
    if (!bundleDiskPaths.has(distPath)) {
      add('error', 'unknown-js-bundle', `assets.json references "${distPath}" which is not in config/base.js BUNDLES`);
    }
    if (!existsSync(join(repoRoot, distPath))) {
      add('error', 'missing-dist-js', `${distPath} does not exist`);
    }
  }

  for (const rel of [`${registryDir}/public/boilerplate.txt`, `${registryDir}/public/boilerplate-minimal.txt`]) {
    const abs = join(repoRoot, rel);
    if (!existsSync(abs)) {
      add('error', 'missing-boilerplate', `${rel} missing — run npm run docs:build`);
      continue;
    }
    const text = readFileSync(abs, 'utf8');
    const isMinimal = rel.endsWith('boilerplate-minimal.txt');
    if (!text.includes(`@${pkg.version}/dist/`)) {
      add('error', 'boilerplate-version-mismatch', `${rel} does not reference @${pkg.version}/dist/`);
    }
    for (const css of assets.css) {
      if (!text.includes(`${assets.cdnBase}/${css.path}`)) {
        add('error', 'boilerplate-missing-css', `${rel} is missing CSS asset "${css.path}"`);
      }
    }
    for (const js of [...assets.js.head, ...assets.js.body]) {
      const url = `${assets.cdnBase}/${js.path}`;
      if (isMinimal && js.status === 'experimental') {
        if (text.includes(url)) {
          add('error', 'boilerplate-unexpected-experimental', `${rel} should omit experimental asset "${js.path}"`);
        }
      } else if (!text.includes(url)) {
        add('error', 'boilerplate-missing-js', `${rel} is missing JS asset "${js.path}"`);
      }
    }
  }

  return issues;
}

export function validateAll(): Issue[] {
  const issues: Issue[] = [];
  const allIds = components.map(c => c.id);
  const deprecatedIds = components.filter(c => isDeprecatedComponent(c.id)).map(c => c.id);

  for (const source of components) {
    const extractedPath = `${registryDir}/extracted/${source.id}.json`;
    if (!existsSync(join(repoRoot, extractedPath))) {
      issues.push({
        level: 'error',
        component: source.id,
        rule: 'not-extracted',
        message: `${extractedPath} missing — run npm run docs:extract`,
      });
      continue;
    }
    const facts = readJsonFile<Facts>(extractedPath);
    const override = existsSync(join(repoRoot, `${docsDir}/overrides/${source.id}.json`))
      ? readJsonFile<Override>(`${docsDir}/overrides/${source.id}.json`)
      : null;
    const shared = facts.inherits
      .map(base => `${docsDir}/overrides/_shared/${base}.json`)
      .filter(p => existsSync(join(repoRoot, p)))
      .map(p => readJsonFile<SharedOverride>(p));
    const sourceText = source.ts ? readFileSync(join(repoRoot, source.ts), 'utf8') : undefined;

    issues.push(
      ...validateComponent({
        id: source.id,
        facts,
        override,
        shared,
        allIds,
        deprecatedIds,
        scopedRuleCount: matchScopedRules(source, facts.tag).length,
        sourceText,
      }),
    );
  }

  issues.push(...validateUtilities());
  issues.push(...validateRuntime());
  issues.push(...validateAssets());
  issues.push(...validateContent());
  issues.push(...validateBundle());

  return issues;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  const issues = validateAll();
  const errors = issues.filter(i => i.level === 'error');
  const warnings = issues.filter(i => i.level === 'warning');
  for (const issue of cli.quiet ? errors : issues) {
    console.log(`${issue.level.toUpperCase()} [${issue.component}] ${issue.rule}: ${issue.message}`);
  }
  console.log(`${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exitCode = errors.length > 0 ? 1 : 0;

  const manifestPath = `${registryDir}/manifest.json`;
  if (existsSync(join(repoRoot, manifestPath))) {
    const manifest = readJsonFile<Manifest>(manifestPath);
    manifest.validated = errors.length === 0;
    writeJsonFile(manifestPath, manifest);
    if (!cli.quiet) {
      console.log(`manifest.validated = ${manifest.validated}`);
    }
  }
}
