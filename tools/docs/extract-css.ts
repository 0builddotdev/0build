import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import postcss, { type Declaration, type Rule } from 'postcss';

import type { CssClass, CssVar } from '../../src/docs/schema/index.ts';
import { components, type ComponentSource } from './components.ts';
import { parseDocsCli, readJsonFile, registryDir, repoRoot, writeJsonFile } from './util.ts';

export interface CssFacts {
  cssClasses: CssClass[];
  cssVars: CssVar[];
}

interface VarUsage {
  name: string;
  fallback: string | null;
}

function extractVarUsages(value: string): VarUsage[] {
  const usages: VarUsage[] = [];
  let index = 0;
  for (;;) {
    const start = value.indexOf('var(', index);
    if (start === -1) break;
    let depth = 1;
    let i = start + 4;
    let comma = -1;
    while (i < value.length && depth > 0) {
      const ch = value[i];
      if (ch === '(') depth += 1;
      else if (ch === ')') depth -= 1;
      else if (ch === ',' && depth === 1 && comma === -1) comma = i;
      i += 1;
    }
    const inner = value.slice(start + 4, i - 1);
    const name = (comma === -1 ? inner : inner.slice(0, comma - (start + 4))).trim();
    const fallback = comma === -1 ? null : inner.slice(comma - (start + 4) + 1).trim();
    if (name.startsWith('--')) usages.push({ name, fallback });
    index = i;
  }
  return usages;
}

function normalizeValue(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function collectCssFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true, recursive: true })) {
    if (entry.isFile() && entry.name.endsWith('.css')) {
      out.push(join(entry.parentPath, entry.name));
    }
  }
  return out.sort();
}

function selectorClasses(selector: string): string[] {
  const out = [...selector.matchAll(/\.([A-Za-z_][\w-]*)/g)].map(m => m[1]);
  // Attribute selectors like [class*='z-inline'] also reference class tokens.
  for (const m of selector.matchAll(/\[class[*^~|]?=\s*['"]([^'"]+)['"]\]/g)) {
    out.push(...m[1].split(/\s+/).filter(Boolean));
  }
  return [...new Set(out)];
}

function matchesScope(selector: string, patterns: string[], tag: string | null): boolean {
  return selector.split(',').some(part => {
    const classes = selectorClasses(part);
    const typeMatch = tag !== null && new RegExp(`(^|[\\s>+~])${tag}(?![\\w-])`).test(part);
    const classMatch = patterns.some(pattern => {
      const name = pattern.replace(/^\./, '');
      if (name.endsWith('*')) {
        const prefix = name.slice(0, -1);
        return classes.some(c => c.startsWith(prefix));
      }
      return classes.includes(name);
    });
    return typeMatch || classMatch;
  });
}

function layerRules(source: string): Rule[] {
  const root = postcss.parse(source);
  const rules: Rule[] = [];
  root.walkAtRules('layer', atRule => {
    if (atRule.params.trim() !== 'components') return;
    atRule.walkRules(rule => {
      rules.push(rule);
    });
  });
  return rules;
}

export function matchScopedRules(
  source: ComponentSource,
  tag: string | null,
): { rule: Rule; file: string }[] {
  const matched: { rule: Rule; file: string }[] = [];
  for (const rel of source.css) {
    const file = join(repoRoot, rel);
    for (const rule of layerRules(readFileSync(file, 'utf8'))) {
      if (!matchesScope(rule.selector, source.cssSelectors, tag)) continue;
      matched.push({ rule, file: rel });
    }
  }
  return matched;
}

export function extractCssFacts(
  source: ComponentSource,
  tag: string | null,
  clsDefaultClasses: string[],
): CssFacts {
  const ownFiles = new Set(source.css.map(f => join(repoRoot, f)));
  const varPrefixes = source.cssSelectors
    .filter(p => p.startsWith('.'))
    .map(p => `--${p.replace(/^\./, '').replace(/\*$/, '')}`);

  const globalDeclarations = new Set<string>();
  for (const file of collectCssFiles(join(repoRoot, 'src/css'))) {
    // Skip own files and retired legacy CSS (not part of the documented surface).
    if (ownFiles.has(file) || file.startsWith(join(repoRoot, 'src/css/retired'))) continue;
    const parsed = postcss.parse(readFileSync(file, 'utf8'));
    parsed.walkDecls(decl => {
      if (decl.prop.startsWith('--')) globalDeclarations.add(decl.prop);
    });
  }

  const isComputed = (name: string) => /--.*-computed$/.test(name);
  const isGlobalToken = (name: string) =>
    globalDeclarations.has(name) && !varPrefixes.some(prefix => name.startsWith(prefix));

  const localDeclarations = new Set<string>();
  const matched = matchScopedRules(source, tag);
  for (const { rule } of matched) {
    rule.walkDecls(decl => {
      if (decl.prop.startsWith('--')) localDeclarations.add(decl.prop);
    });
  }

  const consumers = new Map<string, Set<string>>();
  for (const { rule } of matched) {
    rule.walkDecls(decl => {
      for (const usage of extractVarUsages(decl.value)) {
        let set = consumers.get(usage.name);
        if (!set) {
          set = new Set();
          consumers.set(usage.name, set);
        }
        set.add(decl.prop);
      }
    });
  }

  const resolveAffects = (name: string, depth = 0): string[] => {
    const out = new Set<string>();
    if (depth > 5) return [];
    for (const prop of consumers.get(name) ?? []) {
      // Follow every custom-property consumer, not just -computed intermediates,
      // so plain var chains (a -> b -> padding) resolve to the final properties.
      if (prop.startsWith('--')) {
        for (const p of resolveAffects(prop, depth + 1)) out.add(p);
      } else {
        out.add(prop);
      }
    }
    return [...out].sort();
  };

  const vars = new Map<string, CssVar>();
  const classes = new Map<string, CssClass>();
  const exactRoots = source.cssSelectors
    .filter(p => !p.endsWith('*'))
    .map(p => p.replace(/^\./, ''));
  const prefixRoots = source.cssSelectors
    .filter(p => p.endsWith('*'))
    .map(p => p.replace(/^\./, '').slice(0, -1));
  const rootClass = exactRoots[0] ?? prefixRoots[0] ?? '';
  const stateClasses = new Set(clsDefaultClasses);

  // modifier signals: compounds of owned classes (.a.b) and rules that only redeclare custom properties
  const compoundClasses = new Set<string>();
  const varOnlyClasses = new Set<string>();
  const isOwned = (cls: string) =>
    exactRoots.includes(cls) ||
    prefixRoots.some(prefix => cls.startsWith(prefix)) ||
    stateClasses.has(cls);
  for (const { rule } of matched) {
    for (const part of rule.selector.split(',')) {
      const all = selectorClasses(part);
      const hasCompound = /\.([A-Za-z_][\w-]*)\./.test(part);
      if (hasCompound && all.length > 1 && all.every(isOwned)) {
        for (const c of all) compoundClasses.add(c);
      }
    }
    const decls = (rule.nodes ?? []).filter(n => n.type === 'decl') as Declaration[];
    if (decls.length > 0 && decls.every(d => d.prop.startsWith('--'))) {
      for (const c of selectorClasses(rule.selector)) varOnlyClasses.add(c);
    }
  }

  for (const { rule, file } of matched) {
    let afterComputedComment = false;
    for (const node of rule.nodes ?? []) {
      if (node.type === 'comment' && /computed value/i.test(node.text)) {
        afterComputedComment = true;
        continue;
      }
      if (node.type !== 'decl') continue;
      const decl = node as Declaration;

      if (decl.prop.startsWith('--')) {
        const name = decl.prop;
        if (isComputed(name) || afterComputedComment || isGlobalToken(name)) continue;
        if (!vars.has(name)) {
          vars.set(name, {
            name,
            default: normalizeValue(decl.value),
            scope: normalizeValue(rule.selector),
            kind: 'base',
            syntax: '',
            affects: resolveAffects(name),
            description: '',
            file,
          });
        }
        continue;
      }

      for (const usage of extractVarUsages(decl.value)) {
        const name = usage.name;
        if (localDeclarations.has(name) || isComputed(name) || isGlobalToken(name)) continue;
        const existing = vars.get(name);
        if (existing) {
          existing.affects = [...new Set([...existing.affects, decl.prop])].sort();
        } else {
          vars.set(name, {
            name,
            default: usage.fallback ?? '',
            scope: normalizeValue(rule.selector),
            kind: 'hook',
            syntax: '',
            affects: [decl.prop],
            description: '',
            file,
          });
        }
      }
    }

    for (const cls of selectorClasses(rule.selector)) {
      if (!isOwned(cls) || classes.has(cls)) continue;
      const isRoot = source.standalone || cls === rootClass;
      const role: CssClass['role'] =
        isRoot
          ? 'root'
          : stateClasses.has(cls)
            ? 'state'
            : compoundClasses.has(cls) || varOnlyClasses.has(cls)
              ? 'modifier'
              : 'element';
      classes.set(cls, {
        class: `.${cls}`,
        role,
        appliesTo: isRoot ? (tag ?? `.${cls}`) : `.${rootClass}`,
        description: '',
      });
    }
  }

  return {
    cssClasses: [...classes.values()].sort((a, b) => a.class.localeCompare(b.class)),
    cssVars: [...vars.values()].sort((a, b) => a.name.localeCompare(b.name)),
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  const selected =
    cli.ids.length > 0 ? components.filter(c => cli.ids.includes(c.id)) : components;
  for (const source of selected) {
    const extracted = readJsonFile<{
      tag: string | null;
      parts: { items: { defaultCls: string }[] };
      cssClasses: CssClass[];
      cssVars: CssVar[];
    }>(`${registryDir}/extracted/${source.id}.json`);
    const clsDefaults = extracted.parts.items.map(item => item.defaultCls).filter(Boolean);
    const facts = extractCssFacts(source, extracted.tag, clsDefaults);
    writeJsonFile(`${registryDir}/extracted/${source.id}.json`, { ...extracted, ...facts });
    if (!cli.quiet) {
      console.log(`${registryDir}/extracted/${source.id}.json (css)`);
    }
  }
  if (cli.quiet) {
    console.log(`extract-css: ${selected.length} component(s)`);
  }
}
