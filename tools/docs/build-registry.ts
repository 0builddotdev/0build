import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  ComponentRecordSchema,
  type ChildContent,
  type ChildElement,
  type ComponentRecord,
  type Override,
  type SharedOverride,
} from '../../src/docs/schema/index.ts';
import { components } from './components.ts';
import type { CssFacts } from './extract-css.ts';
import type { TsFacts } from './extract-ts.ts';
import { resolveDescription } from './resolve.ts';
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

type Facts = TsFacts & CssFacts;

function capitalize(id: string): string {
  return id.charAt(0).toUpperCase() + id.slice(1);
}

function loadJsonIf<T>(relPath: string): T | null {
  return existsSync(join(repoRoot, relPath)) ? readJsonFile<T>(relPath) : null;
}

export function buildRecord(
  id: string,
  factsInput?: Facts,
  config: DocsConfig = loadDocsConfig(),
): ComponentRecord {
  const facts = factsInput ?? readJsonFile<Facts>(`${registryDir}/extracted/${id}.json`);
  const override = loadJsonIf<Override>(`${docsDir}/overrides/${id}.json`);
  const shared = facts.inherits
    .map(base => loadJsonIf<SharedOverride>(`${docsDir}/overrides/_shared/${base}.json`))
    .filter((s): s is SharedOverride => s !== null);

  const desc = (
    section: Parameters<typeof resolveDescription>[2],
    key: string,
    sharedKey: string = key,
  ): string => resolveDescription(override, shared, section, key, sharedKey);

  const describeChildElement = (node: ChildElement, prefix: string): ChildElement => {
    const path = `${prefix}>${node.element}`;
    return {
      ...node,
      description: desc('children', path),
      ...(node.attributes
        ? {
            attributes: node.attributes.map(attr => ({
              ...attr,
              description: desc('children', `${path}@${attr.name}`),
            })),
          }
        : {}),
      ...(node.children
        ? { children: node.children.map(child => describeChildElement(child, path)) }
        : {}),
    };
  };

  const describeChildren = (nodes: ChildContent[]): ChildContent[] =>
    nodes.map(node => ({
      ...node,
      description: desc('children', node.id),
      ...(node.attributes
        ? {
            attributes: node.attributes.map(attr => ({
              ...attr,
              description: desc('children', `${node.id}@${attr.name}`),
            })),
          }
        : {}),
      ...(node.children
        ? { children: node.children.map(child => describeChildElement(child, node.id)) }
        : {}),
    }));

  const record: ComponentRecord = {
    $schema: `${config.siteUrl}/schema/component.v1.json`,
    schemaVersion: 1,
    id: facts.id,
    title: override?.title ?? capitalize(facts.id),
    category: override?.category ?? '',
    ...(override?.status && override.status !== 'stable' ? { status: override.status } : {}),
    ...(override?.statusNote ? { statusNote: override.statusNote } : {}),
    kind: facts.kind,
    tag: facts.tag,
    summary: override?.summary ?? '',
    inherits: facts.inherits,
    sources: override?.sources ?? facts.sources,
    attributes: facts.attributes.map(attr => ({
      ...attr,
      tokens: override?.attributeTokens?.[attr.name] ?? attr.tokens,
      description: desc('attributes', attr.name),
    })),
    parts: {
      ...facts.parts,
      items: facts.parts.items.map(item => ({
        ...item,
        description: desc('parts', item.key),
      })),
    },
    i18n: facts.i18n.map(key => ({ ...key, description: desc('i18n', key.key) })),
    icons: facts.icons.map(key => ({ ...key, description: desc('icons', key.key) })),
    events: facts.events.map(event => ({
      ...event,
      description: desc('events', event.name, event.name.split(':').slice(1).join(':')),
    })),
    methods: facts.methods.map(method => ({
      ...method,
      description: desc('methods', method.name),
    })),
    dataHooks: facts.dataHooks.map(hook => ({
      ...hook,
      description: desc('dataHooks', hook.attribute),
    })),
    children: describeChildren(facts.children),
    cssClasses: facts.cssClasses.map(cls => ({
      ...cls,
      role: override?.roleOverrides?.cssClasses?.[cls.class] ?? cls.role,
      description: desc('cssClasses', cls.class),
    })),
    cssVars: facts.cssVars.map(v => ({
      ...v,
      syntax: override?.syntaxOverrides?.cssVars?.[v.name] ?? v.syntax,
      description: desc('cssVars', v.name),
    })),
    keyboard: override?.keyboard ?? [],
    accessibility: {
      aria: facts.accessibility.aria.map(part => ({
        ...part,
        description: desc('aria', part.part),
      })),
      notes: override?.accessibilityNotes ?? [],
    },
    notes: override?.notes ?? [],
    related: override?.related ?? [],
  };

  return ComponentRecordSchema.parse(record);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  const config = loadDocsConfig();
  const selected =
    cli.ids.length > 0 ? components.filter(c => cli.ids.includes(c.id)) : components;
  for (const source of selected) {
    const record = buildRecord(source.id, undefined, config);
    const relPath = `${registryDir}/data/components/${source.id}.json`;

    if (record.status === 'deprecated') {
      rmSync(join(repoRoot, relPath), { force: true });

      if (!cli.quiet) {
        console.log(`${relPath} (omitted: deprecated)`);
      }

      continue;
    }

    writeJsonFile(relPath, record);

    if (!cli.quiet) {
      console.log(relPath);
    }
  }
  if (cli.quiet) {
    console.log(`build-registry: ${selected.length} component(s)`);
  }
}
