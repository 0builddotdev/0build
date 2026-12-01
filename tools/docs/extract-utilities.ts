import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import postcss, { type AtRule, type Declaration, type Rule } from 'postcss';

import {
  UtilitiesCategoryMapSchema,
  UtilitiesRegistrySchema,
  type UtilitiesCategoryMap,
  type UtilitiesRegistry,
  type UtilityCategory,
  type UtilityDeclaration,
  type UtilityGroup,
  type UtilityRule,
} from '../../src/docs/schema/index.ts';
import {
  docsDir,
  loadDocsConfig,
  parseDocsCli,
  readJsonFile,
  registryDir,
  repoRoot,
  writeJsonFile,
  type DocsConfig,
} from './util.ts';

const UTILITY_DIRS: { dir: string; kind: 'value-driven' | 'constant'; defaultLayer: string }[] = [
  { dir: 'src/css/value-driven', kind: 'value-driven', defaultLayer: 'styles' },
  { dir: 'src/css/constants', kind: 'constant', defaultLayer: 'utilities' },
  { dir: 'src/css/core-components', kind: 'constant', defaultLayer: 'components' },
];

const IGNORED_VAR_PREFIXES = ['--tw-', '--default-'];
const IGNORED_VARS = new Set(['--spacing']);
const VAR_RE = /var\(\s*(--[\w-]+)/g;

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function unescapeSelector(selector: string): string {
  return normalizeWhitespace(selector)
    .replace(/\\3([0-9a-fA-F])\s?/g, '$1')
    .replace(/\\([:/[\].!%(),])/g, '$1')
    .replace(/^\.dark\s+\.dark:/, '.dark:');
}

function isIgnoredVar(name: string): boolean {
  return IGNORED_VARS.has(name) || IGNORED_VAR_PREFIXES.some(p => name.startsWith(p));
}

function extractVariables(decls: UtilityDeclaration[], kind: 'value-driven' | 'constant'): string[] {
  if (kind === 'constant') return [];
  const vars = new Set<string>();
  for (const d of decls) {
    VAR_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = VAR_RE.exec(d.value))) {
      if (!isIgnoredVar(m[1])) {
        vars.add(m[1]);
      }
    }
  }
  return [...vars];
}

function titleFromId(id: string): string {
  return id
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function getRuleContext(rule: Rule): { layer: string | null; inMedia: boolean; inKeyframes: boolean } {
  let layer: string | null = null;
  let inMedia = false;
  let inKeyframes = false;

  for (let p = rule.parent; p && p.type !== 'root'; p = p.parent) {
    if (p.type !== 'atrule') continue;
    const at = p as AtRule;
    if (at.name.endsWith('keyframes')) {
      inKeyframes = true;
    } else if (at.name === 'layer') {
      layer ??= at.params.trim() || null;
    } else if (at.name === 'media' || at.name === 'supports' || at.name === 'container') {
      inMedia = true;
    }
  }

  return { layer, inMedia, inKeyframes };
}

export function discoverUtilityBasenames(): string[] {
  const names = new Set<string>();
  for (const { dir } of UTILITY_DIRS) {
    const abs = join(repoRoot, dir);
    if (!existsSync(abs)) continue;
    for (const file of readdirSync(abs)) {
      if (file.endsWith('.css')) {
        names.add(file.slice(0, -4));
      }
    }
  }
  return [...names].sort();
}

export function loadUtilityCategories(): UtilitiesCategoryMap {
  return UtilitiesCategoryMapSchema.parse(
    readJsonFile<unknown>(`${docsDir}/utilities/categories.json`),
  );
}

export function validateCategoryCoverage(
  categoryMap: UtilitiesCategoryMap = loadUtilityCategories(),
): { uncategorized: string[]; stale: string[]; duplicate: string[] } {
  const discovered = new Set(discoverUtilityBasenames());
  const seen = new Set<string>();
  const duplicate: string[] = [];
  const stale: string[] = [];

  for (const cat of categoryMap.categories) {
    for (const util of cat.utilities) {
      if (seen.has(util)) duplicate.push(util);
      seen.add(util);
      if (!discovered.has(util)) stale.push(util);
    }
  }

  const uncategorized = [...discovered].filter(u => !seen.has(u)).sort();
  return {
    uncategorized,
    stale: stale.sort(),
    duplicate: duplicate.sort(),
  };
}

function parseUtilityFile(
  relPath: string,
  kind: 'value-driven' | 'constant',
  defaultLayer: string,
): { rules: UtilityRule[]; responsive: boolean } {
  const cssText = readFileSync(join(repoRoot, relPath), 'utf8');
  const root = postcss.parse(cssText);
  let responsive = false;
  const rules: UtilityRule[] = [];

  root.walkAtRules('media', () => {
    responsive = true;
  });

  root.walkRules(rule => {
    const ctx = getRuleContext(rule);
    if (ctx.inKeyframes || ctx.inMedia) return;

    const declarations: UtilityDeclaration[] = [];
    rule.walkDecls(decl => {
      declarations.push({
        prop: (decl as Declaration).prop,
        value: normalizeWhitespace((decl as Declaration).value),
      });
    });

    if (declarations.length === 0) return;

    const layer = ctx.layer ?? defaultLayer;
    const variables = extractVariables(declarations, kind);
    const scaled = declarations.some(d => /calc\(\s*var\(--spacing\)\s*\*/.test(d.value));

    for (const rawSelector of rule.selector.split(',')) {
      const selector = unescapeSelector(rawSelector);
      if (!selector) continue;

      const dark = selector.startsWith('.dark:') || rawSelector.trim().startsWith('.dark ');
      const opacity = /\/o(?:\b|$|\s|>|:)/.test(selector);

      rules.push({
        selector,
        kind,
        layer,
        declarations,
        variables,
        scaled,
        dark,
        opacity,
      });
    }
  });

  return { rules, responsive };
}

export function extractUtilities(config: DocsConfig = loadDocsConfig()): UtilitiesRegistry {
  const categoryMap = loadUtilityCategories();
  const coverage = validateCategoryCoverage(categoryMap);
  if (
    coverage.uncategorized.length > 0 ||
    coverage.stale.length > 0 ||
    coverage.duplicate.length > 0
  ) {
    throw new Error(
      `Utility category mapping mismatch: uncategorized=[${coverage.uncategorized.join(', ')}] stale=[${coverage.stale.join(', ')}] duplicate=[${coverage.duplicate.join(', ')}]`,
    );
  }

  const categories: UtilityCategory[] = [...categoryMap.categories]
    .sort((a, b) => a.order - b.order)
    .map(cat => {
      const groups: UtilityGroup[] = [];

      for (const utilId of cat.utilities) {
        const sources: string[] = [];
        const rules: UtilityRule[] = [];
        let responsive = false;

        for (const sourceSpec of UTILITY_DIRS) {
          const relPath = `${sourceSpec.dir}/${utilId}.css`;
          if (!existsSync(join(repoRoot, relPath))) continue;
          sources.push(relPath);
          const parsed = parseUtilityFile(relPath, sourceSpec.kind, sourceSpec.defaultLayer);
          rules.push(...parsed.rules);
          if (parsed.responsive) responsive = true;
        }

        groups.push({
          id: utilId,
          title: titleFromId(utilId),
          category: cat.id,
          sources,
          responsive,
          notes: cat.notes?.[utilId] ?? [],
          rules,
        });
      }

      return {
        id: cat.id,
        title: cat.title,
        order: cat.order,
        summary: cat.summary,
        groups,
      };
    });

  return UtilitiesRegistrySchema.parse({
    $schema: `${config.siteUrl}/schema/utilities.v1.json`,
    schemaVersion: 1,
    categories,
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  const config = loadDocsConfig();
  const registry = extractUtilities(config);
  writeJsonFile(`${registryDir}/extracted/utilities.json`, registry);
  writeJsonFile(`${registryDir}/data/utilities.json`, registry);
  const totalGroups = registry.categories.reduce((sum, c) => sum + c.groups.length, 0);
  const totalRules = registry.categories.reduce(
    (sum, c) => sum + c.groups.reduce((gSum, g) => gSum + g.rules.length, 0),
    0,
  );
  if (cli.quiet) {
    console.log(
      `extract-utilities: ${registry.categories.length} categories, ${totalGroups} groups, ${totalRules} rules`,
    );
  } else {
    console.log(`${registryDir}/extracted/utilities.json (${totalGroups} groups, ${totalRules} rules)`);
    console.log(`${registryDir}/data/utilities.json`);
  }
}
