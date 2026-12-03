import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  ClassDeclaration,
  Node,
  Project,
  SyntaxKind,
  type Expression,
  type NewExpression,
  type ObjectLiteralExpression,
  type ParameterDeclaration,
  type SourceFile,
} from 'ts-morph';

import type {
  Accessibility,
  Attribute,
  ChildContent,
  ComponentEvent,
  DataHook,
  EventDetail,
  I18nKey,
  IconKey,
  Kind,
  Method,
  Parts,
  Sources,
} from '../../src/docs/schema/index.ts';
import { components, type ComponentSource } from './components.ts';
import { parseDocsCli, registryDir, repoRoot, writeJsonFile } from './util.ts';

export interface TsFacts {
  id: string;
  kind: Kind;
  tag: string | null;
  inherits: string[];
  sources: Sources;
  attributes: Attribute[];
  parts: Parts;
  i18n: I18nKey[];
  icons: IconKey[];
  events: ComponentEvent[];
  methods: Method[];
  dataHooks: DataHook[];
  children: ChildContent[];
  accessibility: Accessibility;
}

interface ChainLink {
  name: string;
  cls: ClassDeclaration;
}

const LIFECYCLE = new Set([
  'connectedCallback',
  'disconnectedCallback',
  'adoptedCallback',
  'attributeChangedCallback',
  'firstUpdated',
  'updated',
  'willUpdate',
  'shouldUpdate',
  'render',
  'createRenderRoot',
]);

const INTERNAL_DATA_ATTRS = new Set(['data-part', 'data-fn', 'data-host-inner', 'data-docs-only']);

let sharedProject: Project | null = null;

export function getSharedProject(): Project {
  if (!sharedProject) {
    sharedProject = new Project({
      tsConfigFilePath: join(repoRoot, 'tsconfig.json'),
      skipAddingFilesFromTsConfig: true,
    });
  }
  return sharedProject;
}

export function getOrAddSourceFile(project: Project, absPath: string): SourceFile {
  return project.getSourceFile(absPath) ?? project.addSourceFileAtPath(absPath);
}

function stripQuotes(name: string): string {
  return name.replace(/^['"]|['"]$/g, '');
}

function isOwnSource(filePath: string): boolean {
  return !filePath.includes('node_modules');
}

function originalDeclarations(expr: Node): Node[] {
  const symbol = expr.getSymbol();
  const aliased = symbol?.getAliasedSymbol();
  return (aliased ?? symbol)?.getDeclarations() ?? [];
}

function resolveClassSymbol(expr: Node): ClassDeclaration | undefined {
  for (const decl of originalDeclarations(expr)) {
    if (Node.isClassDeclaration(decl)) return decl;
  }
  return undefined;
}

function resolveMixinFactory(expr: Node): ClassDeclaration | undefined {
  for (const decl of originalDeclarations(expr)) {
    if (Node.isVariableDeclaration(decl)) {
      const init = decl.getInitializer();
      if (!init) continue;
      const inner = init.getDescendantsOfKind(SyntaxKind.ClassDeclaration)[0];
      if (inner) return inner;
    }
  }
  return undefined;
}

function getClassChain(cls: ClassDeclaration): ChainLink[] {
  const links: ChainLink[] = [{ name: cls.getName() ?? '', cls }];
  const seen = new Set<ClassDeclaration>([cls]);

  const walk = (expr: Node | undefined, depth: number) => {
    if (!expr || depth > 10) return;
    if (Node.isCallExpression(expr)) {
      const callee = expr.getExpression();
      const inner = resolveMixinFactory(callee);
      if (inner && !seen.has(inner)) {
        seen.add(inner);
        links.push({ name: callee.getText(), cls: inner });
      }
      walk(expr.getArguments()[0], depth + 1);
      return;
    }
    const base = resolveClassSymbol(expr);
    if (!base || seen.has(base)) return;
    if (!isOwnSource(base.getSourceFile().getFilePath())) return;
    seen.add(base);
    links.push({ name: base.getName() ?? '', cls: base });
    walk(base.getExtends()?.getExpression(), depth + 1);
  };

  walk(cls.getExtends()?.getExpression(), 0);
  return links;
}

function getDecoratorOptions(
  member: Node,
  decoratorName: string,
): Record<string, Expression> | null {
  if (!Node.isPropertyDeclaration(member) && !Node.isGetAccessorDeclaration(member)) return null;
  const decorator = member.getDecorators().find(d => d.getName() === decoratorName);
  if (!decorator) return null;
  const arg = decorator.getArguments()[0];
  if (!arg || !Node.isObjectLiteralExpression(arg)) return {};
  const out: Record<string, Expression> = {};
  for (const prop of arg.getProperties()) {
    if (Node.isPropertyAssignment(prop)) {
      out[prop.getName()] = prop.getInitializerOrThrow();
    }
  }
  return out;
}

function isTrue(expr: Node | undefined): boolean {
  return expr?.getKind() === SyntaxKind.TrueKeyword;
}

function stringLiteralValue(expr: Node | undefined): string | null {
  if (expr && Node.isStringLiteral(expr)) return expr.getLiteralValue();
  return null;
}

function findProperty(chain: ChainLink[], name: string) {
  for (const link of chain) {
    const prop = link.cls.getProperties().find(p => stripQuotes(p.getName()) === name);
    if (prop) return prop;
  }
  return undefined;
}

function findStringProperty(chain: ChainLink[], name: string): string | null {
  const prop = findProperty(chain, name);
  return stringLiteralValue(prop?.getInitializer()) ?? null;
}

function collectAttributes(chain: ChainLink[]): Attribute[] {
  const seen = new Set<string>();
  const out: Attribute[] = [];

  chain.forEach((link, depth) => {
    const members: Node[] = [
      ...link.cls.getProperties(),
      ...link.cls.getGetAccessors(),
    ].sort((a, b) => a.getPos() - b.getPos());
    for (const member of members) {
      const options = getDecoratorOptions(member, 'property');
      if (!options) continue;
      if (!Node.isPropertyDeclaration(member) && !Node.isGetAccessorDeclaration(member)) continue;

      const property = stripQuotes(member.getName());
      if (seen.has(property)) continue;
      seen.add(property);

      const typeNode = Node.isPropertyDeclaration(member)
        ? member.getTypeNode()
        : member.getReturnTypeNode();
      const type = typeNode ? typeNode.getText() : member.getType().getText();

      let values: string[] | null = null;
      const memberType = member.getType();
      const literals = memberType.isUnion() ? memberType.getUnionTypes() : [memberType];
      if (literals.every(t => t.isStringLiteral())) {
        values = literals.map(t => String(t.getLiteralValue()));
      }

      const attributeOption = stringLiteralValue(options['attribute']);
      const initializer = Node.isPropertyDeclaration(member) ? member.getInitializer() : undefined;

      out.push({
        name: attributeOption ?? property,
        property,
        type,
        values,
        tokens: null,
        default: initializer ? initializer.getText() : null,
        reflect: isTrue(options['reflect']),
        from: depth === 0 ? null : link.name,
        description: '',
      });
    }
  });

  return out;
}

function objectLiteralOf(expr: Expression | undefined): ObjectLiteralExpression | null {
  if (!expr) return null;
  if (Node.isObjectLiteralExpression(expr)) return expr;
  if (Node.isCallExpression(expr)) {
    const arg = expr.getArguments()[0];
    if (arg && Node.isObjectLiteralExpression(arg)) return arg;
  }
  return null;
}

function templateTexts(cls: ClassDeclaration): string[] {
  const out: string[] = [];
  cls.forEachDescendant(node => {
    if (Node.isTemplateExpression(node) || Node.isNoSubstitutionTemplateLiteral(node)) {
      out.push(node.getText());
    }
  });
  return out;
}

function enclosingDataPart(node: Node): string | null {
  let current: Node | undefined = node.getParent();
  while (current) {
    if (Node.isTemplateExpression(current) || Node.isNoSubstitutionTemplateLiteral(current)) {
      const text = current.getText();
      const rel = node.getStart() - current.getStart();
      const before = text.slice(0, Math.max(0, rel));
      const matches = [...before.matchAll(/data-part="([\w-]+)"/g)];
      return matches.length > 0 ? matches[matches.length - 1][1] : null;
    }
    current = current.getParent();
  }
  return null;
}

function collectParts(chain: ChainLink[]): Parts {
  const defaultClsTarget = findStringProperty(chain, 'cls-default-element');
  const defaultStlTarget = findStringProperty(chain, 'stl-default-element');

  const clsDefaults = new Map<string, string>();
  for (const link of chain) {
    const literal = objectLiteralOf(link.cls.getProperty('$cls')?.getInitializer());
    if (literal) {
      for (const p of literal.getProperties()) {
        if (Node.isPropertyAssignment(p)) {
          clsDefaults.set(stripQuotes(p.getName()), stringLiteralValue(p.getInitializer()) ?? '');
        }
      }
      break;
    }
  }

  const stlKeys = new Set<string>();
  const renderKeys = new Set<string>();
  for (const link of chain) {
    const literal = objectLiteralOf(link.cls.getProperty('$stl')?.getInitializer());
    if (literal) {
      for (const p of literal.getProperties()) {
        if (Node.isPropertyAssignment(p)) stlKeys.add(stripQuotes(p.getName()));
      }
    }
    link.cls.forEachDescendant(node => {
      if (Node.isCallExpression(node)) {
        const name = node.getExpression();
        if (Node.isPropertyAccessExpression(name) && name.getName() === 'partStyle') {
          const key = stringLiteralValue(node.getArguments()[0]);
          if (key !== null) {
            stlKeys.add(key);
            renderKeys.add(key);
          }
        }
      }
      if (Node.isElementAccessExpression(node)) {
        const expr = node.getExpression();
        const arg = node.getArgumentExpression();
        if (
          Node.isPropertyAccessExpression(expr) &&
          expr.getName() === '$cls' &&
          arg &&
          Node.isStringLiteral(arg)
        ) {
          renderKeys.add(arg.getLiteralValue());
        }
      }
    });
    for (const text of templateTexts(link.cls)) {
      for (const m of text.matchAll(/data-part="([\w-]+)"/g)) renderKeys.add(m[1]);
    }
  }

  const keys = [...new Set([...clsDefaults.keys(), ...renderKeys])].sort();
  return {
    defaultClsTarget,
    defaultStlTarget,
    items: keys.map(key => ({
      key,
      defaultCls: clsDefaults.get(key) ?? '',
      supportsCls: true,
      supportsStl: stlKeys.has(key),
      foundIn: [
        ...(clsDefaults.has(key) ? (['$cls'] as const) : []),
        ...(renderKeys.has(key) ? (['render'] as const) : []),
      ],
      description: '',
    })),
  };
}

function cleanType(text: string): string {
  return text.replace(/import\("[^"]*"\)\.(\w+)/g, '$1');
}

function detailFromExpression(expr: Node, chain: ChainLink[]): EventDetail {
  if (Node.isObjectLiteralExpression(expr)) {
    const fields = expr.getProperties().flatMap(p => {
      if (Node.isPropertyAssignment(p)) {
        return [{ name: p.getName(), type: cleanType(p.getInitializerOrThrow().getType().getText()) }];
      }
      if (Node.isShorthandPropertyAssignment(p)) {
        return [{ name: p.getName(), type: cleanType(p.getType().getText()) }];
      }
      return [];
    });
    return {
      type: `{ ${fields.map(f => `${f.name}: ${f.type}`).join('; ')} }`,
      fields,
    };
  }
  if (Node.isCallExpression(expr)) {
    const callee = expr.getExpression();
    if (Node.isPropertyAccessExpression(callee)) {
      for (const link of chain) {
        const method = link.cls.getMethod(callee.getName());
        const body = method?.getBody();
        if (body) {
          for (const ret of body.getDescendantsOfKind(SyntaxKind.ReturnStatement)) {
            const retExpr = ret.getExpression();
            if (retExpr && Node.isObjectLiteralExpression(retExpr)) {
              return detailFromExpression(retExpr, chain);
            }
          }
        }
      }
    }
  }
  if (Node.isIdentifier(expr)) {
    for (const decl of originalDeclarations(expr)) {
      let init: Node | undefined;
      if (Node.isVariableDeclaration(decl)) {
        init = decl.getInitializer();
      } else if (Node.isShorthandPropertyAssignment(decl)) {
        const checker = expr.getProject().getTypeChecker().compilerObject;
        const valueSymbol = checker.getShorthandAssignmentValueSymbol(decl.compilerNode);
        const valueDecl = valueSymbol?.declarations?.[0];
        const varDecl = decl
          .getSourceFile()
          .getDescendantsOfKind(SyntaxKind.VariableDeclaration)
          .find(v => v.compilerNode === valueDecl);
        init = varDecl?.getInitializer();
      }
      if (init && Node.isObjectLiteralExpression(init)) {
        return detailFromExpression(init, chain);
      }
    }
  }
  return { type: cleanType(expr.getType().getText()), fields: [] };
}

function emitNames(expr: Node): string[] {
  const literal = stringLiteralValue(expr);
  if (literal !== null) return [literal];
  if (Node.isConditionalExpression(expr)) {
    return [...emitNames(expr.getWhenTrue()), ...emitNames(expr.getWhenFalse())];
  }
  return [];
}

function customEventOptions(node: Node): {
  bubbles: boolean;
  cancelable: Node | undefined;
  detail: Node | undefined;
} | null {
  if (!Node.isNewExpression(node)) return null;
  if (node.getExpression().getText() !== 'CustomEvent') return null;
  const opts = node.getArguments()[1];
  const out = { bubbles: false, cancelable: undefined as Node | undefined, detail: undefined as Node | undefined };
  if (opts && Node.isObjectLiteralExpression(opts)) {
    for (const p of opts.getProperties()) {
      if (Node.isShorthandPropertyAssignment(p)) {
        if (p.getName() === 'bubbles') out.bubbles = isTrue(p.getNameNode());
        if (p.getName() === 'cancelable') out.cancelable = p.getNameNode();
        if (p.getName() === 'detail') out.detail = p.getNameNode();
        continue;
      }
      if (!Node.isPropertyAssignment(p)) continue;
      if (p.getName() === 'bubbles') out.bubbles = isTrue(p.getInitializer());
      if (p.getName() === 'cancelable') out.cancelable = p.getInitializer();
      if (p.getName() === 'detail') out.detail = p.getInitializer();
    }
  }
  return out;
}

function collectEvents(chain: ChainLink[], eventPrefix: string): ComponentEvent[] {
  const byName = new Map<string, ComponentEvent>();
  const add = (event: ComponentEvent) => {
    if (!byName.has(event.name)) byName.set(event.name, event);
  };

  // Mechanism 1: this.emit(name, detail, cancelable) where emit builds `${eventPrefix}:${name}`
  const emitMethods = chain
    .map(link => link.cls.getMethod('emit'))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const prefixEmit = emitMethods.find(m =>
    m.getDescendantsOfKind(SyntaxKind.TemplateExpression).some(t =>
      t.getText().includes('this.eventPrefix'),
    ),
  );
  if (prefixEmit) {
    let bubbles = false;
    for (const node of prefixEmit.getDescendantsOfKind(SyntaxKind.NewExpression)) {
      const opts = customEventOptions(node);
      if (opts) bubbles = opts.bubbles;
    }
    chain.forEach((link, depth) => {
      link.cls.forEachDescendant(node => {
        if (!Node.isCallExpression(node)) return;
        const callee = node.getExpression();
        if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== 'emit') return;
        const args = node.getArguments();
        if (args.length === 0) return;
        const detail = args[1] ? detailFromExpression(args[1], chain) : null;
        for (const name of emitNames(args[0])) {
          add({
            name: `${eventPrefix}:${name}`,
            cancelable: isTrue(args[2]),
            bubbles,
            detail,
            ...(depth > 0 ? { from: link.name } : {}),
            description: '',
          });
        }
      });
    });
  }

  // Mechanism 2: new CustomEvent(this['x-event'] | 'literal', opts) anywhere in the chain
  chain.forEach((link, depth) => {
    link.cls.forEachDescendant(node => {
      const opts = customEventOptions(node);
      if (!opts) return;
      const nameExpr = (node as import('ts-morph').NewExpression).getArguments()[0];
      if (!nameExpr) return;
      let name: string | null = null;
      const literal = stringLiteralValue(nameExpr);
      if (literal !== null) {
        name = literal;
      } else if (Node.isElementAccessExpression(nameExpr)) {
        const arg = nameExpr.getArgumentExpression();
        const prop = stringLiteralValue(arg);
        if (prop) name = findStringProperty(chain, prop);
      }
      if (!name) return;
      const cancelable = isTrue(opts.cancelable);
      add({
        name,
        cancelable,
        bubbles: opts.bubbles,
        detail: opts.detail ? detailFromExpression(opts.detail, chain) : null,
        ...(depth > 0 ? { from: link.name } : {}),
        description: '',
      });
    });
  });

  // Mechanism 3: wrapper methods building `${this['x-prefix']}:${suffix}` — resolve call sites
  for (const [depth, link] of chain.entries()) {
    for (const method of link.cls.getMethods()) {
      const templates = method.getDescendantsOfKind(SyntaxKind.TemplateExpression);
      const prefixTemplate = templates.find(t => /this\['([\w-]+)'\]/.test(t.getText()));
      if (!prefixTemplate) continue;
      const hasCustomEvent = method
        .getDescendantsOfKind(SyntaxKind.NewExpression)
        .some(n => customEventOptions(n));
      if (!hasCustomEvent) continue;
      const prefixProp = prefixTemplate.getText().match(/this\['([\w-]+)'\]/)?.[1];
      const prefix = prefixProp ? findStringProperty(chain, prefixProp) : null;
      if (!prefix) continue;
      let bubbles = false;
      for (const n of method.getDescendantsOfKind(SyntaxKind.NewExpression)) {
        const opts = customEventOptions(n);
        if (opts) bubbles = opts.bubbles;
      }
      const methodName = method.getName();
      for (const caller of chain) {
        caller.cls.forEachDescendant(node => {
          if (!Node.isCallExpression(node)) return;
          const callee = node.getExpression();
          if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== methodName) return;
          const args = node.getArguments();
          const suffix = stringLiteralValue(args[0]);
          if (suffix === null) return;
          add({
            name: `${prefix}:${suffix}`,
            cancelable: isTrue(args[1]),
            bubbles,
            detail: null,
            ...(depth > 0 ? { from: link.name } : {}),
            description: '',
          });
        });
      }
    }
  }

  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function collectMethods(chain: ChainLink[]): Method[] {
  const seen = new Set<string>();
  const out: Method[] = [];

  chain.forEach((link, depth) => {
    for (const method of link.cls.getMethods()) {
      const name = method.getName();
      if (seen.has(name) || LIFECYCLE.has(name) || method.isAbstract()) continue;
      const scope = method.getScope();
      if (scope === 'private' || scope === 'protected') continue;
      seen.add(name);
      out.push({
        name,
        params: method.getParameters().map(p => ({
          name: p.getName(),
          type: p.getTypeNode()?.getText() ?? p.getType().getText(),
          optional: p.hasQuestionToken() || p.hasInitializer(),
          default: p.getInitializer()?.getText() ?? null,
        })),
        returns: method.getReturnTypeNode()?.getText() ?? method.getReturnType().getText(),
        static: method.isStatic(),
        ...(depth > 0 ? { from: link.name } : {}),
        description: '',
      });
    }
  });

  return out.sort((a, b) => a.name.localeCompare(b.name));
}

interface HookCandidate {
  attribute: string;
  values: Set<string>;
  read: boolean;
  singleSelector: boolean;
  host: boolean;
  external: boolean;
  from: string | undefined;
  role: DataHook['role'];
}

function collectDataHooks(chain: ChainLink[]): DataHook[] {
  const hooks = new Map<string, HookCandidate>();

  const ensure = (attribute: string, depth: number, link: ChainLink): HookCandidate => {
    let hook = hooks.get(attribute);
    if (!hook) {
      hook = {
        attribute,
        values: new Set(),
        read: false,
        singleSelector: false,
        host: false,
        external: false,
        from: depth > 0 ? link.name : undefined,
        role: 'config',
      };
      hooks.set(attribute, hook);
    }
    return hook;
  };

  const mineComparisons = (root: Node, attribute: string, hook: HookCandidate) => {
    const attrCall = `getAttribute('${attribute}')`;
    const aliases = new Set<string>();
    root.forEachDescendant(node => {
      if (!Node.isVariableDeclaration(node)) return;
      const init = node.getInitializer()?.getText() ?? '';
      if (init.includes(attrCall)) {
        aliases.add(node.getName());
      } else {
        const base = init.match(/^(\w+)\.trim\(\)$/);
        if (base && aliases.has(base[1])) aliases.add(node.getName());
      }
    });
    root.forEachDescendant(node => {
      if (!Node.isBinaryExpression(node)) return;
      if (node.getOperatorToken().getKind() !== SyntaxKind.EqualsEqualsEqualsToken) return;
      const left = node.getLeft();
      const right = node.getRight();
      const literal = stringLiteralValue(right) ?? stringLiteralValue(left);
      if (literal === null) return;
      const other = stringLiteralValue(right) !== null ? left : right;
      const text = other.getText();
      if (text.includes(attrCall) || aliases.has(text)) hook.values.add(literal);
    });
  };

  chain.forEach((link, depth) => {
    link.cls.forEachDescendant(node => {
      if (Node.isCallExpression(node)) {
        const callee = node.getExpression();
        if (!Node.isPropertyAccessExpression(callee)) return;
        const fn = callee.getName();
        const arg = node.getArguments()[0];

        if (fn === 'getAttribute' || fn === 'hasAttribute') {
          const attribute = stringLiteralValue(arg);
          if (attribute?.startsWith('data-')) {
            const hook = ensure(attribute, depth, link);
            hook.read = true;
            if (fn === 'hasAttribute' && callee.getExpression().getKind() === SyntaxKind.ThisKeyword) {
              hook.host = true;
            }
            mineComparisons(link.cls, attribute, hook);
          }
          return;
        }

        if (['querySelector', 'querySelectorAll', 'closest', 'matches'].includes(fn)) {
          const selector = stringLiteralValue(arg);
          if (!selector) return;
          const matches = [...selector.matchAll(/\[data-([\w-]+)(?:=["']([^"']*)["'])?\]/g)];
          const single = /^\[data-[\w-]+(?:=["'][^"']*["'])?\]$/.test(selector.trim());
          for (const m of matches) {
            const hook = ensure(`data-${m[1]}`, depth, link);
            if (single) hook.singleSelector = true;
            if (m[2]) hook.values.add(m[2]);
          }
        }
      }

      if (Node.isPropertyAccessExpression(node) && node.getName() !== 'dataset') {
        const expr = node.getExpression();
        if (Node.isPropertyAccessExpression(expr) && expr.getName() === 'dataset') {
          const hook = ensure(`data-${node.getName()}`, depth, link);
          hook.read = true;
          hook.role = 'read-only';
        }
      }
    });

    for (const text of templateTexts(link.cls)) {
      for (const m of text.matchAll(/\bdata-([\w-]+)(?==|[\s>])/g)) {
        const attribute = `data-${m[1]}`;
        if (INTERNAL_DATA_ATTRS.has(attribute)) continue;
        const hook = ensure(attribute, depth, link);
        hook.singleSelector = true;
        if (hook.role === 'config') hook.role = 'marker';
      }
    }
  });

  // External triggers: document-level toggle system activated by a base (ensureToggleListener)
  const toggleLink = chain.find(link =>
    link.cls.getDescendantsOfKind(SyntaxKind.CallExpression).some(c => {
      const e = c.getExpression();
      return Node.isIdentifier(e) && e.getText() === 'ensureToggleListener';
    }),
  );
  if (toggleLink) {
    const toggleFile = toggleLink.cls
      .getSourceFile()
      .getImportDeclarations()
      .flatMap(imp => imp.getNamedImports())
      .find(n => n.getName() === 'ensureToggleListener')
      ?.getImportDeclaration()
      .getModuleSpecifierSourceFile();
    if (toggleFile) {
      for (const attr of ['data-toggle', 'data-open', 'data-close']) {
        const used = toggleFile
          .getDescendantsOfKind(SyntaxKind.StringLiteral)
          .some(s => s.getLiteralValue() === attr);
        if (!used) continue;
        const hook = ensure(attr, chain.indexOf(toggleLink), toggleLink);
        hook.external = true;
        hook.read = true;
        hook.role = 'trigger';
      }
    }
  }

  const out: DataHook[] = [];
  for (const hook of hooks.values()) {
    if (!hook.read && !hook.singleSelector) continue;
    let role = hook.role;
    if (hook.values.size > 0 && hook.read && !hook.external) role = 'trigger';
    if (hook.attribute === 'data-part') role = 'marker';
    if (hook.attribute === 'data-fn') role = 'config';
    out.push({
      attribute: hook.attribute,
      values: [...hook.values].sort(),
      appliesTo: hook.external ? 'external-trigger' : hook.host ? 'host' : 'descendant',
      role,
      ...(hook.from ? { from: hook.from } : {}),
      description: '',
    });
  }
  return out.sort((a, b) => a.attribute.localeCompare(b.attribute));
}

function collectI18n(chain: ChainLink[]): I18nKey[] {
  const defaults = new Map<string, string>();
  for (const link of chain) {
    const literal = objectLiteralOf(link.cls.getProperty('defaultI18n')?.getInitializer());
    if (literal) {
      for (const p of literal.getProperties()) {
        if (Node.isPropertyAssignment(p)) {
          defaults.set(stripQuotes(p.getName()), stringLiteralValue(p.getInitializer()) ?? '');
        }
      }
    }
  }

  const usedIn = new Map<string, Set<string>>();
  const addUsedIn = (key: string, part: string) => {
    let set = usedIn.get(key);
    if (!set) {
      set = new Set();
      usedIn.set(key, set);
    }
    set.add(part);
  };
  const partBefore = (text: string, pos: number): string | null => {
    const matches = [...text.slice(0, pos).matchAll(/data-part="([\w-]+)"/g)];
    return matches.length > 0 ? matches[matches.length - 1][1] : null;
  };

  const keys = new Set<string>(defaults.keys());
  for (const link of chain) {
    link.cls.forEachDescendant(node => {
      if (!Node.isCallExpression(node)) return;
      const callee = node.getExpression();
      if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== 'getI18nText') return;
      const key = stringLiteralValue(node.getArguments()[0]);
      if (key === null) return;
      keys.add(key);
      const part = enclosingDataPart(node);
      if (part) {
        addUsedIn(key, part);
        return;
      }
      // label assigned to a variable before the template: trace ${variable} usages
      let cur: Node | undefined = node.getParent();
      while (cur && !Node.isVariableDeclaration(cur)) cur = cur.getParent();
      if (cur && Node.isVariableDeclaration(cur)) {
        const varName = cur.getName();
        const re = new RegExp(`\\$\\{${varName}\\}`, 'g');
        for (const source of chain) {
          for (const text of templateTexts(source.cls)) {
            for (const m of text.matchAll(re)) {
              const p = partBefore(text, m.index ?? 0);
              if (p) addUsedIn(key, p);
            }
          }
        }
      }
    });
  }

  return [...keys].sort().map(key => {
    const def = defaults.get(key) ?? '';
    return {
      key,
      default: def,
      placeholders: [...def.matchAll(/\{(\w+)\}/g)].map(m => m[1]),
      usedIn: [...(usedIn.get(key) ?? [])].sort(),
      description: '',
    };
  });
}

function collectIcons(chain: ChainLink[]): IconKey[] {
  const builtin = new Set<string>();
  for (const link of chain) {
    const method = link.cls.getMethod('$icons');
    if (!method) continue;
    method.forEachDescendant(node => {
      if (!Node.isBinaryExpression(node)) return;
      if (node.getOperatorToken().getKind() !== SyntaxKind.EqualsEqualsEqualsToken) return;
      const literal = stringLiteralValue(node.getRight()) ?? stringLiteralValue(node.getLeft());
      if (literal !== null) builtin.add(literal);
    });
  }

  const keys = new Map<string, { usedIn: Set<string>; configuredBy: string | null }>();
  for (const link of chain) {
    link.cls.forEachDescendant(node => {
      if (!Node.isCallExpression(node)) return;
      const callee = node.getExpression();
      if (!Node.isPropertyAccessExpression(callee) || callee.getName() !== '$icons') return;
      const arg = node.getArguments()[0];
      const key = stringLiteralValue(arg);
      if (key === null) return;
      let entry = keys.get(key);
      if (!entry) {
        entry = { usedIn: new Set(), configuredBy: null };
        keys.set(key, entry);
      }
      const part = enclosingDataPart(node);
      if (part) entry.usedIn.add(part);

      // this.icon ? this.$icons(this.icon) … : this.$icons('key')  →  configuredBy
      let current: Node | undefined = node.getParent();
      while (current && !Node.isConditionalExpression(current)) current = current.getParent();
      if (current && Node.isConditionalExpression(current)) {
        const cond = current.getCondition();
        if (Node.isPropertyAccessExpression(cond) && cond.getExpression().getKind() === SyntaxKind.ThisKeyword) {
          const other = current.getWhenTrue().getText();
          if (other.includes(`$icons(this.${cond.getName()})`)) {
            entry.configuredBy = cond.getName();
          }
        }
      }
    });
  }

  return [...keys.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, entry]) => ({
      key,
      usedIn: [...entry.usedIn].sort(),
      builtin: builtin.has(key),
      configuredBy: entry.configuredBy,
      description: '',
    }));
}

function resolveHelperFunction(chain: ChainLink[], name: string) {
  for (const link of chain) {
    for (const call of link.cls.getDescendantsOfKind(SyntaxKind.CallExpression)) {
      const expr = call.getExpression();
      if (Node.isIdentifier(expr) && expr.getText() === name) {
        for (const decl of originalDeclarations(expr)) {
          if (Node.isFunctionDeclaration(decl)) return decl;
        }
      }
    }
  }
  return undefined;
}

function collectChildren(chain: ChainLink[]): ChildContent[] {
  const entries = new Map<string, ChildContent>();
  const reactive = chain.some(link =>
    link.cls
      .getDescendantsOfKind(SyntaxKind.CallExpression)
      .some(c => {
        const e = c.getExpression();
        return (
          Node.isPropertyAccessExpression(e) &&
          e.getName() === 'hasAttribute' &&
          stringLiteralValue(c.getArguments()[0]) === 'data-reactive'
        );
      }),
  );

  for (const link of chain) {
    link.cls.forEachDescendant(node => {
      if (!Node.isStringLiteral(node)) return;
      const selector = node.getLiteralValue();
      const m = selector.match(/([a-zA-Z][\w-]*)?\[data-fn="([\w-]+)"\]/);
      if (!m) return;
      const id = m[2];
      if (entries.has(id)) return;
      const attributes: ChildContent['attributes'] = [
        { name: 'data-fn', required: true, values: [id], description: '' },
      ];
      if (reactive) {
        attributes.push({ name: 'data-reactive', required: false, type: 'boolean', description: '' });
      }
      entries.set(id, {
        id,
        selector: selector.replace(/^:scope\s*>\s*/, ''),
        element: m[1] ?? '*',
        required: false,
        description: '',
        attributes,
      });
    });
  }

  const dataSource = entries.get('data-source');
  if (dataSource) {
    const helper = resolveHelperFunction(chain, 'selectToObject');
    const optionAttrs: NonNullable<ChildContent['attributes']> = [
      { name: 'value', type: 'string', required: false, description: '' },
      { name: 'disabled', type: 'boolean', required: false, description: '' },
      { name: 'selected', type: 'boolean', required: false, description: '' },
    ];
    const groupAttrs: NonNullable<ChildContent['attributes']> = [
      { name: 'label', type: 'string', required: true, description: '' },
      { name: 'disabled', type: 'boolean', required: false, description: '' },
    ];
    if (helper) {
      const text = helper.getText();
      if (/optgroup\s*\.\s*dataset\s*\.\s*key/.test(text)) {
        groupAttrs.push({ name: 'data-key', type: 'string', required: false, description: '' });
      }
      if (/dataset\s*\.\s*keywords/.test(text)) {
        optionAttrs.push({
          name: 'data-keywords',
          type: 'comma-separated string',
          required: false,
          description: '',
        });
        // The same data-attribute processor also runs on optgroup, so group-level
        // data-keywords is part of the markup contract too.
        if (/processDataAttributes\(\s*optgroup\s*\)/.test(text)) {
          groupAttrs.push({
            name: 'data-keywords',
            type: 'comma-separated string',
            required: false,
            description: '',
          });
        }
      }
    }
    const dataReads = new Set<string>();
    for (const link of chain) {
      link.cls.forEachDescendant(node => {
        if (Node.isPropertyAccessExpression(node)) {
          const expr = node.getExpression();
          if (Node.isPropertyAccessExpression(expr) && expr.getName() === 'data') {
            dataReads.add(node.getName());
          }
          return;
        }
        if (Node.isCallExpression(node)) {
          const expr = node.getExpression();
          if (Node.isPropertyAccessExpression(expr) && expr.getName() === 'getOptionData') {
            for (const arg of node.getArguments().slice(1)) {
              const literal = stringLiteralValue(arg);
              if (literal) {
                dataReads.add(literal.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase());
              }
            }
          }
        }
      });
    }
    for (const name of [...dataReads].sort()) {
      if (name === 'keywords') continue;
      optionAttrs.push({ name: `data-${name}`, type: 'string', required: false, description: '' });
    }
    const option = {
      element: 'option',
      repeatable: true,
      description: '',
      attributes: optionAttrs,
    };
    dataSource.children = [
      {
        element: 'optgroup',
        repeatable: true,
        description: '',
        attributes: groupAttrs,
        children: [option],
      },
      option,
    ];
  }

  const icons = entries.get('icons');
  if (icons) {
    const helper = resolveHelperFunction(chain, 'extractIconStrings');
    const selector = helper
      ?.getDescendantsOfKind(SyntaxKind.StringLiteral)
      .map(s => s.getLiteralValue())
      .find(v => v.includes('[data-key]'));
    if (selector) {
      const tag = selector.match(/^([a-zA-Z][\w-]*)\[/)?.[1] ?? '*';
      icons.children = [
        {
          element: tag,
          repeatable: true,
          description: '',
          attributes: [{ name: 'data-key', type: 'string', required: true, description: '' }],
        },
      ];
    }
  }

  return [...entries.values()].sort((a, b) => a.id.localeCompare(b.id));
}

function collectAria(chain: ChainLink[]): Accessibility {
  const parts = new Map<string, Map<string, string>>();
  const tagRe = /<([a-zA-Z][\w-]*)((?:\$\{(?:[^{}]|\{[^{}]*\})*\}|"[^"]*"|'[^']*'|[^>])*)>/g;
  const attrRe = /(data-part|role|aria-[\w-]+)=(?:"([^"]*)"|\$\{)/g;

  for (const link of chain) {
    for (const text of templateTexts(link.cls)) {
      for (const tag of text.matchAll(tagRe)) {
        const attrs = tag[2];
        const found = [...attrs.matchAll(attrRe)];
        const part = found.find(a => a[1] === 'data-part' && a[2] !== undefined)?.[2];
        if (!part) continue;
        let map = parts.get(part);
        if (!map) {
          map = new Map();
          parts.set(part, map);
        }
        for (const a of found) {
          if (a[1] === 'data-part') continue;
          const value = a[2] !== undefined ? a[2] : 'dynamic';
          if (!map.has(a[1])) map.set(a[1], value);
        }
      }
    }
  }

  return {
    aria: [...parts.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([part, attrs]) => ({
        part,
        attributes: [...attrs.entries()]
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([name, value]) => ({ name, value })),
        description: '',
      })),
    notes: [],
  };
}

const SINGLETON_DELEGATE = 'src/js/shared/helpers/toggle.ts';

function collectSingletonEvents(file: SourceFile, prefix: string): ComponentEvent[] {
  const byName = new Map<string, ComponentEvent>();
  const add = (event: ComponentEvent) => {
    if (!byName.has(event.name)) byName.set(event.name, event);
  };
  const wanted = `${prefix}:`;

  file.forEachDescendant(node => {
    const opts = customEventOptions(node);
    if (!opts) return;
    const nameExpr = (node as NewExpression).getArguments()[0];
    const literal = stringLiteralValue(nameExpr);
    if (literal === null || !literal.startsWith(wanted)) return;
    add({
      name: literal,
      cancelable: isTrue(opts.cancelable),
      bubbles: opts.bubbles,
      detail: opts.detail ? detailFromExpression(opts.detail, []) : null,
      description: '',
    });
  });

  // Function wrappers building `prefix:${param}` — resolve literal call-site arguments
  for (const fn of file.getFunctions()) {
    const fnName = fn.getName();
    if (!fnName) continue;
    const wrapper = fn
      .getDescendantsOfKind(SyntaxKind.TemplateExpression)
      .find(t => t.getText().startsWith(`\`${wanted}\${`));
    if (!wrapper) continue;
    const eventNode = fn
      .getDescendantsOfKind(SyntaxKind.NewExpression)
      .find(n => customEventOptions(n));
    const opts = eventNode ? customEventOptions(eventNode) : null;
    if (!opts) continue;
    const spans = wrapper.getTemplateSpans();
    if (spans.length !== 1) continue;
    const spanExpr = spans[0].getExpression();
    if (!Node.isIdentifier(spanExpr)) continue;
    const paramIndex = fn.getParameters().findIndex(p => p.getName() === spanExpr.getText());
    if (paramIndex === -1) continue;
    const detail = opts.detail ? detailFromExpression(opts.detail, []) : null;

    file.forEachDescendant(node => {
      if (!Node.isCallExpression(node)) return;
      const callee = node.getExpression();
      if (!Node.isIdentifier(callee) || callee.getText() !== fnName) return;
      const suffix = stringLiteralValue(node.getArguments()[paramIndex]);
      if (suffix === null) return;
      add({
        name: `${wanted}${suffix}`,
        cancelable: isTrue(opts.cancelable),
        bubbles: opts.bubbles,
        detail,
        description: '',
      });
    });
  }

  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function collectSingletonHooks(file: SourceFile): DataHook[] {
  const hooks = new Map<string, { read: boolean; written: boolean; values: Set<string> }>();
  const ensure = (attribute: string) => {
    let hook = hooks.get(attribute);
    if (!hook) {
      hook = { read: false, written: false, values: new Set() };
      hooks.set(attribute, hook);
    }
    return hook;
  };

  file.forEachDescendant(node => {
    if (Node.isCallExpression(node)) {
      const callee = node.getExpression();
      if (!Node.isPropertyAccessExpression(callee)) return;
      const fn = callee.getName();
      const arg = node.getArguments()[0];

      if (fn === 'getAttribute' || fn === 'hasAttribute') {
        const attribute = stringLiteralValue(arg);
        if (attribute?.startsWith('data-') && !INTERNAL_DATA_ATTRS.has(attribute)) {
          ensure(attribute).read = true;
        }
        return;
      }

      if (fn === 'setAttribute') {
        const attribute = stringLiteralValue(arg);
        if (attribute?.startsWith('data-') && !INTERNAL_DATA_ATTRS.has(attribute)) {
          ensure(attribute).written = true;
        }
        return;
      }

      if (['querySelector', 'querySelectorAll', 'closest', 'matches'].includes(fn)) {
        const selector = stringLiteralValue(arg);
        if (!selector) return;
        for (const m of selector.matchAll(/\[data-([\w-]+)(?:=["']([^"']*)["'])?\]/g)) {
          const attribute = `data-${m[1]}`;
          if (INTERNAL_DATA_ATTRS.has(attribute)) continue;
          const hook = ensure(attribute);
          hook.read = true;
          if (m[2]) hook.values.add(m[2]);
        }
      }
    }

    if (Node.isPropertyAccessExpression(node) && node.getName() !== 'dataset') {
      const expr = node.getExpression();
      if (Node.isPropertyAccessExpression(expr) && expr.getName() === 'dataset') {
        ensure(`data-${node.getName()}`).read = true;
      }
    }
  });

  return [...hooks.entries()]
    .map(([attribute, hook]) => ({
      attribute,
      values: [...hook.values].sort(),
      appliesTo: hook.read && !hook.written ? ('external-trigger' as const) : ('descendant' as const),
      role: hook.read && !hook.written ? ('config' as const) : ('marker' as const),
      description: '',
    }))
    .sort((a, b) => a.attribute.localeCompare(b.attribute));
}

function collectDelegateHooks(
  delegate: SourceFile,
  singleton: SourceFile,
  scopeClass: string,
): DataHook[] {
  const out = new Map<string, DataHook>();
  const mentionsScope = (text: string) =>
    text.includes(`.${scopeClass}`) ||
    text.includes(`'${scopeClass}'`) ||
    text.includes(`"${scopeClass}"`);

  const scopeAware = new Set<string>();
  for (const fn of delegate.getFunctions()) {
    const name = fn.getName();
    if (name && mentionsScope(fn.getText())) scopeAware.add(name);
  }
  for (const imp of delegate.getImportDeclarations()) {
    const resolved = imp.getModuleSpecifierSourceFile();
    if (!resolved || resolved.getFilePath() !== singleton.getFilePath()) continue;
    for (const named of imp.getNamedImports()) {
      const fn = singleton.getFunction(named.getName());
      if (fn && mentionsScope(fn.getText())) scopeAware.add(named.getName());
    }
  }

  // Trigger attributes whose `if (x !== null)` branch calls a scope-aware function
  delegate.forEachDescendant(node => {
    if (!Node.isCallExpression(node)) return;
    const callee = node.getExpression();
    const name = Node.isIdentifier(callee)
      ? callee.getText()
      : Node.isPropertyAccessExpression(callee)
        ? callee.getName()
        : null;
    if (!name || !scopeAware.has(name)) return;

    let cur: Node | undefined = node.getParent();
    while (cur) {
      if (Node.isIfStatement(cur)) {
        const cond = cur.getExpression();
        if (
          Node.isBinaryExpression(cond) &&
          cond.getOperatorToken().getKind() === SyntaxKind.ExclamationEqualsEqualsToken &&
          cond.getRight().getKind() === SyntaxKind.NullKeyword &&
          Node.isIdentifier(cond.getLeft())
        ) {
          for (const decl of originalDeclarations(cond.getLeft())) {
            if (!Node.isVariableDeclaration(decl)) continue;
            const init = decl.getInitializer();
            if (!init || !Node.isCallExpression(init)) continue;
            const initCallee = init.getExpression();
            if (
              Node.isPropertyAccessExpression(initCallee) &&
              initCallee.getName() === 'getAttribute'
            ) {
              const attribute = stringLiteralValue(init.getArguments()[0]);
              if (attribute?.startsWith('data-') && !out.has(attribute)) {
                out.set(attribute, {
                  attribute,
                  values: [],
                  appliesTo: 'external-trigger',
                  role: 'trigger',
                  description: '',
                });
              }
            }
          }
        }
      }
      cur = cur.getParent();
    }
  });

  // Marker attributes co-occurring with the scope class in delegate selectors
  delegate.forEachDescendant(node => {
    if (!Node.isStringLiteral(node)) return;
    const value = node.getLiteralValue();
    if (!value.includes(`.${scopeClass}`)) return;
    for (const m of value.matchAll(/\[data-([\w-]+)\]/g)) {
      const attribute = `data-${m[1]}`;
      if (!out.has(attribute)) {
        out.set(attribute, {
          attribute,
          values: [],
          appliesTo: 'host',
          role: 'marker',
          description: '',
        });
      }
    }
  });

  return [...out.values()].sort((a, b) => a.attribute.localeCompare(b.attribute));
}

function collectApiMethods(file: SourceFile, api: string): Method[] {
  const iface = file.getInterface(api);
  if (!iface) throw new Error(`${file.getFilePath()}: interface ${api} not found`);

  const out: Method[] = [];
  const push = (name: string, params: ParameterDeclaration[], returns: string) => {
    out.push({
      name,
      params: params.map(p => ({
        name: p.getName(),
        type: p.getTypeNode()?.getText() ?? p.getType().getText(),
        optional: p.hasQuestionToken() || p.hasInitializer(),
        default: p.getInitializer()?.getText() ?? null,
      })),
      returns,
      static: false,
      description: '',
    });
  };

  for (const member of iface.getMembers()) {
    if (Node.isMethodSignature(member)) {
      push(
        member.getName(),
        member.getParameters(),
        member.getReturnTypeNode()?.getText() ?? member.getReturnType().getText(),
      );
    } else if (Node.isPropertySignature(member)) {
      const typeNode = member.getTypeNode();
      if (typeNode && Node.isFunctionTypeNode(typeNode)) {
        push(
          member.getName(),
          typeNode.getParameters(),
          typeNode.getReturnTypeNode()?.getText() ?? typeNode.getReturnType().getText(),
        );
      }
    }
  }

  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export function singletonFacts(
  source: ComponentSource,
  delegateRelPath: string = SINGLETON_DELEGATE,
): TsFacts {
  const singleton = source.singleton;
  if (!singleton) throw new Error(`${source.id}: no singleton source`);

  const project = getSharedProject();
  const file = getOrAddSourceFile(project, join(repoRoot, singleton.file));
  const prefix = singleton.scope.replace(/^\./, '');

  const hooks = new Map<string, DataHook>();
  for (const hook of collectSingletonHooks(file)) hooks.set(hook.attribute, hook);

  const delegatePath = join(repoRoot, delegateRelPath);
  if (existsSync(delegatePath)) {
    const delegate = getOrAddSourceFile(project, delegatePath);
    for (const hook of collectDelegateHooks(delegate, file, prefix)) {
      if (!hooks.has(hook.attribute)) hooks.set(hook.attribute, hook);
    }
  }

  return {
    id: source.id,
    kind: 'css',
    tag: null,
    inherits: [],
    sources: { ts: null, css: source.css, cssSelectors: source.cssSelectors, singleton },
    attributes: [],
    parts: { defaultClsTarget: null, defaultStlTarget: null, items: [] },
    i18n: [],
    icons: [],
    events: collectSingletonEvents(file, prefix),
    methods: singleton.api ? collectApiMethods(file, singleton.api) : [],
    dataHooks: [...hooks.values()].sort((a, b) => a.attribute.localeCompare(b.attribute)),
    children: [],
    accessibility: { aria: [], notes: [] },
  };
}

export function extractTsFacts(source: ComponentSource): TsFacts {
  if (!source.ts) throw new Error(`${source.id}: no TS source`);
  const project = getSharedProject();
  const file = getOrAddSourceFile(project, join(repoRoot, source.ts));

  const cls = file
    .getClasses()
    .find(c => c.getDecorators().some(d => d.getName() === 'customElement'));
  if (!cls) throw new Error(`${source.ts}: no @customElement class found`);

  const tagDecorator = cls.getDecorators().find(d => d.getName() === 'customElement');
  const tag = stringLiteralValue(tagDecorator?.getArguments()[0]) ?? null;

  const chain = getClassChain(cls);
  const chainNames = chain.map(l => l.name);
  const kind: Kind = chainNames.includes('Hwc') ? 'hwc' : 'controller';
  const eventPrefix = findStringProperty(chain, 'eventPrefix') ?? tag ?? source.id;

  return {
    id: source.id,
    kind,
    tag,
    inherits: chainNames.slice(1),
    sources: { ts: source.ts, css: source.css, cssSelectors: source.cssSelectors },
    attributes: collectAttributes(chain),
    parts: collectParts(chain),
    i18n: collectI18n(chain),
    icons: collectIcons(chain),
    events: collectEvents(chain, eventPrefix),
    methods: collectMethods(chain),
    dataHooks: collectDataHooks(chain),
    children: collectChildren(chain),
    accessibility: collectAria(chain),
  };
}

export function cssOnlyFacts(source: ComponentSource): TsFacts {
  return {
    id: source.id,
    kind: 'css',
    tag: null,
    inherits: [],
    sources: { ts: null, css: source.css, cssSelectors: source.cssSelectors },
    attributes: [],
    parts: { defaultClsTarget: null, defaultStlTarget: null, items: [] },
    i18n: [],
    icons: [],
    events: [],
    methods: [],
    dataHooks: [],
    children: [],
    accessibility: { aria: [], notes: [] },
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  const selected =
    cli.ids.length > 0 ? components.filter(c => cli.ids.includes(c.id)) : components;
  for (const source of selected) {
    const facts = source.ts
      ? extractTsFacts(source)
      : source.singleton
        ? singletonFacts(source)
        : cssOnlyFacts(source);
    writeJsonFile(`${registryDir}/extracted/${source.id}.json`, {
      ...facts,
      cssClasses: [],
      cssVars: [],
    });
    if (!cli.quiet) {
      console.log(`${registryDir}/extracted/${source.id}.json (ts)`);
    }
  }
  if (cli.quiet) {
    console.log(`extract-ts: ${selected.length} component(s)`);
  }
}
