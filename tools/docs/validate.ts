import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  OverrideSchema,
  SharedOverrideSchema,
  type Manifest,
  type Override,
  type SharedOverride,
} from '../../src/docs/schema/index.ts';
import { components } from './components.ts';
import { matchScopedRules } from './extract-css.ts';
import {
  contributingBases,
  factKeys,
  publicItems,
  repeatsName,
  resolveDescription,
  type DescriptionSection,
  type Facts,
} from './resolve.ts';
import { docsDir, readJsonFile, registryDir, repoRoot, writeJsonFile } from './util.ts';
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
  const { id, facts, override, shared, allIds, scopedRuleCount, sourceText } = input;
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

export function validateAll(): Issue[] {
  const issues: Issue[] = [];
  const allIds = components.map(c => c.id);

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
        scopedRuleCount: matchScopedRules(source, facts.tag).length,
        sourceText,
      }),
    );
  }

  issues.push(...validateContent());
  issues.push(...validateBundle());

  return issues;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const issues = validateAll();
  for (const issue of issues) {
    console.log(`${issue.level.toUpperCase()} [${issue.component}] ${issue.rule}: ${issue.message}`);
  }
  const errors = issues.filter(i => i.level === 'error').length;
  const warnings = issues.filter(i => i.level === 'warning').length;
  console.log(`\n${errors} error(s), ${warnings} warning(s)`);
  process.exitCode = errors > 0 ? 1 : 0;

  const manifestPath = `${registryDir}/manifest.json`;
  if (existsSync(join(repoRoot, manifestPath))) {
    const manifest = readJsonFile<Manifest>(manifestPath);
    manifest.validated = errors === 0;
    writeJsonFile(manifestPath, manifest);
    console.log(`manifest.validated = ${manifest.validated}`);
  }
}
