import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Node, Project, SyntaxKind } from 'ts-morph';

import type { Override, SharedOverride } from '../../src/docs/schema/index.ts';
import { components, type ComponentSource } from './components.ts';
import {
  factKeys,
  publicItems,
  resolveDescription,
  type DescriptionSection,
  type Facts,
} from './resolve.ts';
import { docsDir, isDeprecatedComponent, readJsonFile, registryDir, repoRoot } from './util.ts';

export interface ComponentTodo {
  id: string;
  missing: Partial<Record<DescriptionSection, string[]>>;
  stale: { section: DescriptionSection; key: string }[];
  needsTokens: string[];
}

function thisPropertyName(node: Node): string | null {
  if (
    Node.isPropertyAccessExpression(node) &&
    node.getExpression().getKind() === SyntaxKind.ThisKeyword
  ) {
    return node.getName();
  }
  if (
    Node.isElementAccessExpression(node) &&
    node.getExpression().getKind() === SyntaxKind.ThisKeyword
  ) {
    const arg = node.getArgumentExpression();
    return arg && Node.isStringLiteral(arg) ? arg.getLiteralValue() : null;
  }
  return null;
}

export function scanTokenAttributes(source: ComponentSource, facts: Facts): string[] {
  if (!source.ts) return [];
  const project = new Project({
    tsConfigFilePath: join(repoRoot, 'tsconfig.json'),
    skipAddingFilesFromTsConfig: true,
  });
  const file = project.addSourceFileAtPath(join(repoRoot, source.ts));
  const stringAttrs = facts.attributes.filter(a => a.type === 'string');
  const byProperty = new Map(stringAttrs.map(a => [a.property, a.name]));
  const methods = file.getClasses().flatMap(c => c.getMethods());
  const flagged = new Set<string>();

  file.forEachDescendant(node => {
    if (!Node.isCallExpression(node)) return;
    const callee = node.getExpression();

    if (
      Node.isPropertyAccessExpression(callee) &&
      ['split', 'match', 'test'].includes(callee.getName())
    ) {
      const prop = thisPropertyName(callee.getExpression());
      const attr = prop ? byProperty.get(prop) : undefined;
      if (attr) flagged.add(attr);
    }

    const fnName = Node.isIdentifier(callee)
      ? callee.getText()
      : Node.isPropertyAccessExpression(callee)
        ? callee.getName()
        : null;
    if (!fnName) return;
    const method = methods.find(m => m.getName() === fnName);
    if (!method) return;
    const body = method.getText();
    if (!/\.\s*(split|match|test)\s*\(/.test(body)) return;
    node.getArguments().forEach((arg, i) => {
      const prop = thisPropertyName(arg);
      const attr = prop ? byProperty.get(prop) : undefined;
      if (!attr) return;
      const param = method.getParameters()[i];
      if (param && body.includes(param.getName())) flagged.add(attr);
    });
  });

  return [...flagged].sort();
}

export function todoForComponent(
  id: string,
  facts: Facts,
  override: Override | null,
  shared: SharedOverride[],
  source?: ComponentSource,
): ComponentTodo {
  const missing: Partial<Record<DescriptionSection, string[]>> = {};
  for (const item of publicItems(facts)) {
    const description = resolveDescription(override, shared, item.section, item.key, item.sharedKey);
    if (description !== '') continue;
    (missing[item.section] ??= []).push(item.key);
  }

  const keys = factKeys(facts);
  const stale: ComponentTodo['stale'] = [];
  for (const [section, map] of Object.entries(override?.descriptions ?? {})) {
    for (const key of Object.keys(map ?? {})) {
      if (!keys[section as DescriptionSection].has(key)) {
        stale.push({ section: section as DescriptionSection, key });
      }
    }
  }

  return {
    id,
    missing,
    stale,
    needsTokens: source ? scanTokenAttributes(source, facts) : [],
  };
}

export function todoAll(): ComponentTodo[] {
  const out: ComponentTodo[] = [];
  for (const source of components) {
    if (isDeprecatedComponent(source.id)) {
      continue;
    }

    const extractedPath = `${registryDir}/extracted/${source.id}.json`;
    if (!existsSync(join(repoRoot, extractedPath))) continue;
    const facts = readJsonFile<Facts>(extractedPath);
    const override = existsSync(join(repoRoot, `${docsDir}/overrides/${source.id}.json`))
      ? readJsonFile<Override>(`${docsDir}/overrides/${source.id}.json`)
      : null;
    const shared = facts.inherits
      .map(base => `${docsDir}/overrides/_shared/${base}.json`)
      .filter(p => existsSync(join(repoRoot, p)))
      .map(p => readJsonFile<SharedOverride>(p));
    const todo = todoForComponent(source.id, facts, override, shared, source);
    if (
      Object.keys(todo.missing).length > 0 ||
      todo.stale.length > 0 ||
      todo.needsTokens.length > 0
    ) {
      out.push(todo);
    }
  }
  return out;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  console.log(JSON.stringify(todoAll(), null, 2));
}
