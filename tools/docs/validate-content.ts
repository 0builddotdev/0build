import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { GuideSchema, RecipeSchema, ReleaseSchema, type Block } from '../../src/docs/schema/index.ts';
import { components } from './components.ts';
import type { Facts } from './resolve.ts';
import { docsDir, isDeprecatedComponent, readJsonFile, registryDir, repoRoot } from './util.ts';
import type { Issue } from './validate.ts';

const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

const GLOBAL_HTML_ATTRS = new Set([
  'id',
  'class',
  'style',
  'hidden',
  'title',
  'slot',
  'tabindex',
  'role',
  'lang',
  'dir',
  'type',
  'part',
  'exportparts',
  'nonce',
  'autofocus',
  'contenteditable',
  'draggable',
  'spellcheck',
  'translate',
  'inputmode',
  'enterkeyhint',
  'accesskey',
]);

const SVG_ELEMENTS = new Set([
  'svg',
  'path',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
  'ellipse',
  'g',
  'defs',
  'use',
  'symbol',
]);

const SVG_ATTRS = new Set([
  'xmlns',
  'viewbox',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-dasharray',
  'stroke-dashoffset',
  'd',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'x',
  'y',
  'x1',
  'x2',
  'y1',
  'y2',
  'width',
  'height',
  'points',
  'transform',
  'opacity',
  'fill-rule',
  'clip-rule',
  'focusable',
]);

function isGlobalAttr(attr: string, allowData: boolean): boolean {
  return (
    GLOBAL_HTML_ATTRS.has(attr) ||
    attr.startsWith('aria-') ||
    (allowData && attr.startsWith('data-'))
  );
}

interface HtmlNode {
  name: string;
  attrs: Record<string, string>;
  children: HtmlNode[];
}

function parseAttrs(text: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }

  return attrs;
}

export function parseHtml(html: string): HtmlNode[] {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script\s*>/gi, '$1</script>')
    .replace(/(<style\b[^>]*>)[\s\S]*?<\/style\s*>/gi, '$1</style>');
  const root: HtmlNode = { name: '#root', attrs: {}, children: [] };
  const stack: HtmlNode[] = [root];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;
  let m: RegExpExecArray | null;

  while ((m = re.exec(cleaned))) {
    const closing = m[1] === '/';
    const name = m[2].toLowerCase();

    if (closing) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].name === name) {
          stack.length = i;
          break;
        }
      }
      continue;
    }
    const node: HtmlNode = { name, attrs: parseAttrs(m[3]), children: [] };

    stack[stack.length - 1].children.push(node);

    if (!/\/\s*$/.test(m[3]) && !VOID_ELEMENTS.has(name)) {
      stack.push(node);
    }
  }

  return root.children;
}

function flatten(nodes: HtmlNode[]): HtmlNode[] {
  return nodes.flatMap(n => [n, ...flatten(n.children)]);
}

interface ContractNode {
  element: string;
  selector?: string;
  attributes?: { name: string; required: boolean }[];
  children?: ContractNode[];
}

function matchContract(node: HtmlNode, contracts: ContractNode[]): ContractNode | null {
  for (const c of contracts) {
    if (c.element === '*') return c;

    if (c.element !== node.name) continue;
    const fn = c.selector?.match(/data-fn="([^"]+)"/)?.[1];

    if (fn && node.attrs['data-fn'] !== fn) continue;

    return c;
  }

  return null;
}

function optionPairs(raw: string): { key: string; value: string }[] {
  return raw
    .split(';')
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => {
      const i = part.indexOf(':');

      return i === -1
        ? { key: '', value: part }
        : { key: part.slice(0, i).trim(), value: part.slice(i + 1).trim() };
    });
}

export function checkHtml(html: string, byTag: Map<string, Facts>, owner: string): Issue[] {
  const issues: Issue[] = [];
  const add = (rule: string, message: string) =>
    issues.push({ level: 'error', component: owner, rule, message });

  const nodes = flatten(parseHtml(html));
  const ids = new Set<string>();
  const dataKeys = new Set<string>();

  for (const n of nodes) {
    if (n.attrs.id) ids.add(n.attrs.id);

    if (n.attrs['data-key']) dataKeys.add(n.attrs['data-key']);
  }

  const checkChildren = (
    children: HtmlNode[],
    contracts: ContractNode[],
    host: string,
    allowFreeChildren: boolean,
  ): void => {
    for (const n of children) {
      const c = matchContract(n, contracts);

      if (!c) {
        // Hosts with a `target` attribute (e.g. lightbox) collect their own content
        // children; the data-fn contract only governs the special containers.
        if (!allowFreeChildren) {
          add('unknown-child-element', `<${n.name}> inside <${host}> is not part of the child content contract`);
        }
        continue;
      }
      const contractAttrs = new Map((c.attributes ?? []).map(a => [a.name, a]));

      for (const attr of Object.keys(n.attrs)) {
        if (contractAttrs.has(attr) || isGlobalAttr(attr, false)) continue;

        if (SVG_ELEMENTS.has(n.name) && SVG_ATTRS.has(attr)) continue;
        add('unknown-child-attribute', `<${n.name}> inside <${host}> has no contract attribute "${attr}"`);
      }

      for (const [name, a] of contractAttrs) {
        if (a.required && !(name in n.attrs)) {
          add('missing-child-attribute', `<${n.name}> inside <${host}> requires "${name}"`);
        }
      }

      if (c.children) checkChildren(n.children, c.children, host, false);
    }
  };

  for (const n of nodes) {
    if (n.name.startsWith('z-')) {
      const facts = byTag.get(n.name);

      if (!facts) {
        add('unknown-tag', `<${n.name}> is not in the registry`);
        continue;
      }
      const ownAttrs = new Set(facts.attributes.map(a => a.name));

      for (const attr of Object.keys(n.attrs)) {
        if (!ownAttrs.has(attr) && !isGlobalAttr(attr, true)) {
          add('unknown-attribute', `<${n.name}> has no attribute "${attr}"`);
        }
      }

      for (const [attr, supports] of [
        ['cls', 'supportsCls'],
        ['stl', 'supportsStl'],
      ] as const) {
        const raw = n.attrs[attr];

        if (!raw) continue;

        for (const { key } of optionPairs(raw)) {
          if (key === '') continue;
          const item = facts.parts.items.find(p => p.key === key);

          if (!item) {
            add(`unknown-${attr}-key`, `${attr} key "${key}" does not exist on <${n.name}>`);
          } else if (!item[supports]) {
            add(`unsupported-${attr}-key`, `${attr} key "${key}" does not support ${attr} on <${n.name}>`);
          }
        }
      }

      if (n.attrs.i18n) {
        for (const { key } of optionPairs(n.attrs.i18n)) {
          if (key && !facts.i18n.some(k => k.key === key)) {
            add('unknown-i18n-key', `i18n key "${key}" does not exist on <${n.name}>`);
          }
        }
      }

      if (n.attrs.icon && facts.icons.length > 0) {
        const key = n.attrs.icon;

        if (!facts.icons.some(i => i.key === key) && !dataKeys.has(key)) {
          add('unknown-icon-key', `icon key "${key}" is neither built-in nor provided in the same file`);
        }
      }

      if (facts.children.length > 0) {
        checkChildren(
          n.children,
          facts.children,
          n.name,
          facts.attributes.some(a => a.name === 'target'),
        );
      }
    }

    for (const attr of ['data-toggle', 'data-open', 'data-close']) {
      const value = n.attrs[attr];

      if (value === undefined) continue;

      for (const m of value.matchAll(/#([\w-]+)/g)) {
        if (!ids.has(m[1])) {
          add('unresolved-trigger', `${attr} target "#${m[1]}" has no matching id in the same file`);
        }
      }
    }
  }

  return issues;
}

export function checkLegacyEngine(text: string, owner: string, where: string): Issue[] {
  const issues: Issue[] = [];
  const legacyAttrs = new Set([...text.matchAll(/\bdata-z-[\w-]+/g)].map(m => m[0]));

  for (const attr of legacyAttrs) {
    issues.push({
      level: 'error',
      component: owner,
      rule: 'legacy-engine',
      message: `${where}: legacy 0.7.x attribute "${attr}" — re-express in the 0.8 API`,
    });
  }

  if (/\bzUIkit\b/.test(text)) {
    issues.push({
      level: 'error',
      component: owner,
      rule: 'legacy-engine',
      message: `${where}: legacy zUIkit API reference — use element methods or the singleton API`,
    });
  }

  if (/\bdata-fs\b/.test(text)) {
    issues.push({
      level: 'error',
      component: owner,
      rule: 'legacy-engine',
      message: `${where}: legacy data-fs attribute reference — zRuntime scans [class] directly`,
    });
  }

  if (/\b0\.7\.x\b/.test(text)) {
    issues.push({
      level: 'error',
      component: owner,
      rule: 'legacy-engine',
      message: `${where}: stale 0.7.x version reference`,
    });
  }

  if (/\bzRuntime\.getSafelist\b/.test(text)) {
    issues.push({
      level: 'error',
      component: owner,
      rule: 'legacy-engine',
      message: `${where}: removed zRuntime.getSafelist API reference`,
    });
  }

  return issues;
}

export function checkInlineMd(md: string): string[] {
  const problems: string[] = [];
  const stripped = md.replace(/`[^`]*`/g, '');

  if (/^#{1,6}\s/m.test(stripped)) problems.push('headings are not allowed');

  for (const tag of stripped.match(/<\/?[a-zA-Z][^>]*>/g) ?? []) {
    if (!/^<\/?kbd>$/i.test(tag)) problems.push(`raw HTML other than <kbd>: ${tag}`);
  }

  if (/\{[^{}]*\}/.test(stripped)) problems.push('JSX expressions are not allowed');

  return problems;
}

function checkBlocks(
  blocks: Block[],
  owner: string,
  read: (file: string) => string | null,
  byTag: Map<string, Facts>,
  options: { allowLegacy?: boolean } = {},
): Issue[] {
  const issues: Issue[] = [];
  const add = (rule: string, message: string) =>
    issues.push({ level: 'error', component: owner, rule, message });
  const { allowLegacy = false } = options;

  const mdTexts: { md: string; where: string }[] = [];

  for (const [i, block] of blocks.entries()) {
    if (block.type === 'text' || block.type === 'note') {
      mdTexts.push({ md: block.md, where: `blocks[${i}]` });
    } else if (block.type === 'heading') {
      mdTexts.push({ md: block.text, where: `blocks[${i}].text` });
    } else if (block.type === 'table') {
      block.columns.forEach((c, j) => mdTexts.push({ md: c, where: `blocks[${i}].columns[${j}]` }));
      block.rows.forEach((row, j) =>
        row.forEach((cell, k) => mdTexts.push({ md: cell, where: `blocks[${i}].rows[${j}][${k}]` })),
      );
    } else if (block.type === 'list') {
      block.items.forEach((item, j) => mdTexts.push({ md: item, where: `blocks[${i}].items[${j}]` }));
    } else {
      const content = read(block.file);

      if (content === null) {
        add('missing-content-file', `blocks[${i}] references missing file "${block.file}"`);
        continue;
      }

      if (block.type === 'code' || !allowLegacy) {
        issues.push(...checkLegacyEngine(content, owner, block.file));
        issues.push(...checkHtml(content, byTag, owner));
      }

      if (block.type === 'code' && block.preview) {
        const previewContent = read(block.preview);

        if (previewContent === null) {
          add('missing-content-file', `blocks[${i}] references missing preview file "${block.preview}"`);
          continue;
        }
        const markers = previewContent.match(/<!--\s*@code\s*-->/g) ?? [];

        if (markers.length > 1) {
          add('multiple-code-markers', `${block.preview} contains ${markers.length} <!-- @code --> markers`);
        }
        issues.push(...checkLegacyEngine(previewContent, owner, block.preview));
        const effectivePreview = previewContent.includes('<!-- @code -->')
          ? previewContent.replace('<!-- @code -->', content.trimEnd())
          : previewContent;

        issues.push(...checkHtml(effectivePreview, byTag, owner));
      }
    }
  }

  for (const { md, where } of mdTexts) {
    if (!allowLegacy) {
      issues.push(...checkLegacyEngine(md, owner, where));
    }
    for (const problem of checkInlineMd(md)) {
      add('invalid-inline-md', `${where}: ${problem}`);
    }
  }

  return issues;
}

export function validateContent(): Issue[] {
  const issues: Issue[] = [];
  const byTag = new Map<string, Facts>();

  for (const c of components) {
    const p = `${registryDir}/extracted/${c.id}.json`;

    if (!existsSync(join(repoRoot, p))) continue;
    const facts = readJsonFile<Facts>(p);

    if (facts.tag) byTag.set(facts.tag, facts);
  }

  for (const c of components) {
    if (isDeprecatedComponent(c.id)) {
      continue;
    }

    const dir = join(repoRoot, docsDir, 'recipes', c.id);
    const folders = existsSync(dir)
      ? readdirSync(dir, { withFileTypes: true })
          .filter(d => d.isDirectory())
          .map(d => d.name)
          .sort()
      : [];
    const recipeFolders = folders.filter(f => existsSync(join(dir, f, 'recipe.json')));

    if (recipeFolders.length === 0) {
      issues.push({
        level: 'warning',
        component: c.id,
        rule: 'no-recipes',
        message: `component has no recipes in ${docsDir}/recipes/${c.id}/`,
      });
    }

    for (const folder of recipeFolders) {
      const recipeDir = join(dir, folder);
      const raw = readJsonFile<unknown>(`${docsDir}/recipes/${c.id}/${folder}/recipe.json`);
      const parsed = RecipeSchema.safeParse(raw);

      if (!parsed.success) {
        issues.push({
          level: 'error',
          component: c.id,
          rule: 'recipe-schema',
          message: `${folder}: ${JSON.stringify(parsed.error.issues)}`,
        });
        continue;
      }
      const recipe = parsed.data;

      if (recipe.id !== folder) {
        issues.push({
          level: 'error',
          component: c.id,
          rule: 'recipe-id-mismatch',
          message: `recipe id "${recipe.id}" does not match folder "${folder}"`,
        });
      }

      if (recipe.component !== c.id) {
        issues.push({
          level: 'error',
          component: c.id,
          rule: 'recipe-component-mismatch',
          message: `recipe component "${recipe.component}" does not match folder component "${c.id}"`,
        });
      }
      const files = new Map(
        readdirSync(recipeDir)
          .filter(f => f !== 'recipe.json')
          .map(f => [f, readFileSync(join(recipeDir, f), 'utf8')] as const),
      );

      issues.push(...checkBlocks(recipe.blocks, c.id, file => files.get(file) ?? null, byTag));
      const preview = files.get('preview.html');

      if (preview !== undefined) {
        issues.push(...checkLegacyEngine(preview, c.id, `${folder}/preview.html`));
        const markers = preview.match(/<!--\s*@code\s*-->/g) ?? [];

        if (markers.length > 1) {
          issues.push({
            level: 'error',
            component: c.id,
            rule: 'multiple-code-markers',
            message: `${folder}/preview.html contains ${markers.length} <!-- @code --> markers`,
          });
        }
      }
    }
  }

  const guidesDir = join(repoRoot, docsDir, 'guides');
  const guideFiles = existsSync(guidesDir)
    ? readdirSync(guidesDir).filter(f => f.endsWith('.json')).sort()
    : [];

  for (const file of guideFiles) {
    const raw = readJsonFile<unknown>(`${docsDir}/guides/${file}`);
    const parsed = GuideSchema.safeParse(raw);
    const id = file.replace(/\.json$/, '');

    if (!parsed.success) {
      issues.push({
        level: 'error',
        component: `guide:${id}`,
        rule: 'guide-schema',
        message: `${file}: ${JSON.stringify(parsed.error.issues)}`,
      });
      continue;
    }
    const guide = parsed.data;

    if (guide.id !== id) {
      issues.push({
        level: 'error',
        component: `guide:${id}`,
        rule: 'guide-id-mismatch',
        message: `guide id "${guide.id}" does not match file "${file}"`,
      });
    }
    issues.push(
      ...checkBlocks(
        guide.blocks,
        `guide:${id}`,
        name => {
          const abs = join(guidesDir, name);

          return existsSync(abs) ? readFileSync(abs, 'utf8') : null;
        },
        byTag,
      ),
    );
  }

  const releasesDir = join(repoRoot, docsDir, 'releases');
  const releaseFolders = existsSync(releasesDir)
    ? readdirSync(releasesDir, { withFileTypes: true })
        .filter(d => d.isDirectory() && existsSync(join(releasesDir, d.name, 'release.json')))
        .map(d => d.name)
        .sort()
    : [];

  for (const folder of releaseFolders) {
    const releaseDir = join(releasesDir, folder);
    const owner = `release:${folder}`;
    const raw = readJsonFile<unknown>(`${docsDir}/releases/${folder}/release.json`);
    const parsed = ReleaseSchema.safeParse(raw);

    if (!parsed.success) {
      issues.push({
        level: 'error',
        component: owner,
        rule: 'release-schema',
        message: `${folder}/release.json: ${JSON.stringify(parsed.error.issues)}`,
      });
      continue;
    }
    const release = parsed.data;

    if (release.version !== folder) {
      issues.push({
        level: 'error',
        component: owner,
        rule: 'release-version-mismatch',
        message: `release version "${release.version}" does not match folder "${folder}"`,
      });
    }

    for (const [i, highlight] of release.highlights.entries()) {
      for (const problem of checkInlineMd(highlight)) {
        issues.push({
          level: 'error',
          component: owner,
          rule: 'invalid-inline-md',
          message: `highlights[${i}]: ${problem}`,
        });
      }
    }

    issues.push(
      ...checkBlocks(
        release.blocks,
        owner,
        file => {
          const abs = join(releaseDir, file);

          return existsSync(abs) ? readFileSync(abs, 'utf8') : null;
        },
        byTag,
        { allowLegacy: true },
      ),
    );
  }

  return issues;
}