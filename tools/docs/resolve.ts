import type { Descriptions, Override, SharedOverride } from '../../src/docs/schema/index.ts';
import type { CssFacts } from './extract-css.ts';
import type { TsFacts } from './extract-ts.ts';

export type Facts = TsFacts & CssFacts;

export type DescriptionSection = keyof Descriptions;

export function resolveDescription(
  override: Override | null,
  shared: SharedOverride[],
  section: DescriptionSection,
  key: string,
  sharedKey: string = key,
): string {
  const own = override?.descriptions?.[section]?.[key];
  if (own !== undefined) return own;
  for (const base of shared) {
    const value = base.descriptions?.[section]?.[sharedKey];
    if (value !== undefined) return value;
  }
  return '';
}

export interface PublicItem {
  section: DescriptionSection;
  key: string;
  sharedKey?: string;
}

export function childPaths(facts: Facts): string[] {
  const paths: string[] = [];
  const walk = (node: { element?: string; children?: unknown[] }, prefix: string) => {
    paths.push(prefix);
    const attrs = (node as { attributes?: { name: string }[] }).attributes ?? [];
    for (const attr of attrs) paths.push(`${prefix}@${attr.name}`);
    for (const child of (node.children ?? []) as { element: string }[]) {
      walk(child, `${prefix}>${child.element}`);
    }
  };
  for (const child of facts.children) walk(child, child.id);
  return paths;
}

export function publicItems(facts: Facts): PublicItem[] {
  const items: PublicItem[] = [
    ...facts.attributes.map(a => ({ section: 'attributes' as const, key: a.name })),
    ...facts.parts.items.map(p => ({ section: 'parts' as const, key: p.key })),
    ...facts.i18n.map(k => ({ section: 'i18n' as const, key: k.key })),
    ...facts.icons.map(k => ({ section: 'icons' as const, key: k.key })),
    ...facts.events.map(e => ({
      section: 'events' as const,
      key: e.name,
      sharedKey: e.name.split(':').slice(1).join(':'),
    })),
    ...facts.methods.map(m => ({ section: 'methods' as const, key: m.name })),
    ...facts.dataHooks.map(h => ({ section: 'dataHooks' as const, key: h.attribute })),
    ...facts.cssClasses.map(c => ({ section: 'cssClasses' as const, key: c.class })),
    ...facts.cssVars.map(v => ({ section: 'cssVars' as const, key: v.name })),
    ...childPaths(facts).map(path => ({ section: 'children' as const, key: path })),
    ...facts.accessibility.aria.map(p => ({ section: 'aria' as const, key: p.part })),
  ];
  return items;
}

export function factKeys(facts: Facts): Record<DescriptionSection, Set<string>> {
  const keys: Record<DescriptionSection, Set<string>> = {
    attributes: new Set(facts.attributes.map(a => a.name)),
    parts: new Set(facts.parts.items.map(p => p.key)),
    i18n: new Set(facts.i18n.map(k => k.key)),
    icons: new Set(facts.icons.map(k => k.key)),
    events: new Set(facts.events.map(e => e.name)),
    methods: new Set(facts.methods.map(m => m.name)),
    dataHooks: new Set(facts.dataHooks.map(h => h.attribute)),
    children: new Set(childPaths(facts)),
    aria: new Set(facts.accessibility.aria.map(p => p.part)),
    cssClasses: new Set(facts.cssClasses.map(c => c.class)),
    cssVars: new Set(facts.cssVars.map(v => v.name)),
  };
  return keys;
}

export function contributingBases(facts: Facts): Set<string> {
  const bases = new Set<string>();
  for (const a of facts.attributes) if (a.from) bases.add(a.from);
  for (const e of facts.events) if (e.from) bases.add(e.from);
  for (const m of facts.methods) if (m.from) bases.add(m.from);
  for (const h of facts.dataHooks) if (h.from) bases.add(h.from);
  return bases;
}

export function repeatsName(key: string, description: string): boolean {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const desc = norm(description);
  if (desc.length === 0) return false;
  const candidates = [key, key.split(':').pop() ?? '', key.split('>').pop() ?? ''];
  return candidates.some(c => norm(c) === desc);
}
