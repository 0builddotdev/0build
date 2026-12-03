import type {
  AssetsManifest,
  ChildContent,
  ChildElement,
  ComponentRecord,
  CompiledBlock,
  CompiledGuide,
  CompiledRecipe,
  CompiledRelease,
  ReleasesIndex,
  RuntimeRegistry,
  UtilitiesRegistry,
} from '../../src/docs/schema/index.ts';
import {
  RUNTIME_SHARDS,
  runtimeShardUrl,
  runtimeUrl,
} from './render-runtime-markdown.ts';
import { utilitiesShardUrl, utilitiesUrl } from './render-utilities-markdown.ts';
import type { DocsConfig } from './util.ts';

export type { CompiledGuide, DocsConfig };

export type MdProfile = 'full' | 'compact';

export const SHARD_SECTIONS = ['css-vars', 'css-classes', 'accessibility'] as const;
export type ShardSection = (typeof SHARD_SECTIONS)[number];

export function componentUrl(config: DocsConfig, id: string): string {
  return `${config.siteUrl}${config.componentsPath}/${id}`;
}

export function guideUrl(config: DocsConfig, slug: string): string {
  return `${config.siteUrl}${config.guidesPath}/${slug}`;
}

export function releasesUrl(config: DocsConfig): string {
  return `${config.siteUrl}${config.releasesPath}`;
}

export function releaseMdUrl(config: DocsConfig, version: string): string {
  return `${releasesUrl(config)}/${version}.md`;
}

export function registryUrl(config: DocsConfig, id: string): string {
  return `${config.siteUrl}/registry/${id}.json`;
}

export function fullMdUrl(config: DocsConfig, id: string): string {
  return `${componentUrl(config, id)}.md`;
}

export function compactMdUrl(config: DocsConfig, id: string): string {
  return `${componentUrl(config, id)}.compact.md`;
}

export function shardMdUrl(config: DocsConfig, id: string, section: ShardSection): string {
  return `${componentUrl(config, id)}/${section}.md`;
}

function cell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function table(headers: string[], rows: string[][]): string[] {
  if (rows.length === 0) return [];

  return [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map(row => `| ${row.map(cell).join(' | ')} |`),
  ];
}

function tick(value: string): string {
  return `\`${value}\``;
}

function yesNo(value: boolean): string {
  return value ? '✓' : '—';
}

function attrType(attr: { values?: string[]; type?: string }): string {
  if (attr.values && attr.values.length > 0) return attr.values.map(tick).join(', ');

  return attr.type ? tick(attr.type) : '—';
}

function renderAttributes(record: ComponentRecord): string[] {
  const lines: string[] = [];
  const headers = ['Attribute', 'Type', 'Default', 'From', 'Description'];
  const row = (a: ComponentRecord['attributes'][number], from: string) => [
    tick(a.name),
    tick(a.type),
    a.default === null ? '—' : tick(a.default),
    from,
    a.description,
  ];
  const tokens = (a: ComponentRecord['attributes'][number]) => {
    if (!a.tokens || a.tokens.length === 0) return [];

    return [
      '',
      `**${tick(a.name)} tokens:**`,
      '',
      ...table(
        ['Token', 'Aliases', 'Meaning'],
        a.tokens.map(t => [
          tick(t.token),
          t.aliases.length > 0 ? t.aliases.map(tick).join(', ') : '—',
          t.meaning,
        ]),
      ),
    ];
  };

  const own = record.attributes.filter(a => !a.from);

  if (own.length > 0) {
    lines.push(...table(headers, own.map(a => row(a, '—'))));

    for (const a of own) lines.push(...tokens(a));
  }

  for (const base of record.inherits) {
    const inherited = record.attributes.filter(a => a.from === base);

    if (inherited.length === 0) continue;
    lines.push('', `### Inherited from ${tick(base)}`, '');
    lines.push(...table(headers, inherited.map(a => row(a, tick(base)))));

    for (const a of inherited) lines.push(...tokens(a));
  }

  return lines;
}

function renderParts(record: ComponentRecord): string[] {
  if (record.parts.items.length === 0) return [];

  return [
    `Default ${tick('cls')} target: ${tick(record.parts.defaultClsTarget)}. Default ${tick('stl')} target: ${tick(record.parts.defaultStlTarget)}.`,
    '',
    ...table(
      ['Key', 'Default class', 'cls', 'stl', 'Description'],
      record.parts.items.map(p => [
        tick(p.key),
        p.defaultCls ? tick(p.defaultCls) : '—',
        yesNo(p.supportsCls),
        yesNo(p.supportsStl),
        p.description,
      ]),
    ),
  ];
}

function renderCssVars(record: ComponentRecord): string[] {
  return table(
    ['Variable', 'Default', 'Scope', 'Affects', 'Description'],
    record.cssVars.map(v => [
      tick(v.name),
      tick(v.default),
      tick(v.scope),
      v.affects.length > 0 ? v.affects.map(tick).join(', ') : '—',
      v.description,
    ]),
  );
}

function renderI18n(record: ComponentRecord): string[] {
  return table(
    ['Key', 'Default', 'Description'],
    record.i18n.map(k => [tick(k.key), tick(k.default), k.description]),
  );
}

function renderIcons(record: ComponentRecord): string[] {
  return table(
    ['Key', 'Used in', 'Description'],
    record.icons.map(k => [
      tick(k.key),
      k.usedIn.length > 0 ? k.usedIn.map(tick).join(', ') : '—',
      k.description,
    ]),
  );
}

function renderEvents(record: ComponentRecord): string[] {
  return table(
    ['Event', 'Cancelable', 'Detail', 'Description'],
    record.events.map(e => [
      tick(e.name),
      yesNo(e.cancelable),
      e.detail ? tick(e.detail.type) : '—',
      e.description,
    ]),
  );
}

function renderMethods(record: ComponentRecord): string[] {
  return table(
    ['Method', 'Params', 'Returns', 'Description'],
    record.methods.map(m => [
      tick(`${m.name}()`),
      m.params.length > 0
        ? m.params
            .map(
              p =>
                `${p.name}${p.optional ? '?' : ''}: ${p.type}${p.default !== null ? ` = ${p.default}` : ''}`,
            )
            .map(tick)
            .join(', ')
        : '—',
      tick(m.returns),
      m.description,
    ]),
  );
}

function renderDataHooks(record: ComponentRecord): string[] {
  return table(
    ['Attribute', 'Values', 'Applies to', 'Role', 'Description'],
    record.dataHooks.map(h => [
      tick(h.attribute),
      h.values.length > 0 ? h.values.map(tick).join(', ') : '—',
      tick(h.appliesTo),
      tick(h.role),
      h.description,
    ]),
  );
}

function renderChildNodes(nodes: ChildElement[], depth: number): string[] {
  const lines: string[] = [];
  const pad = '  '.repeat(depth);

  for (const node of nodes) {
    lines.push(`${pad}- ${tick(`<${node.element}>`)} — ${node.description}`);

    if (node.attributes && node.attributes.length > 0) {
      lines.push('');
      const rows = node.attributes.map(a => [
        tick(a.name),
        yesNo(a.required),
        attrType(a),
        a.description,
      ]);

      lines.push(...table(['Attribute', 'Required', 'Type', 'Description'], rows).map(l => pad + '  ' + l));
      lines.push('');
    }

    if (node.children) lines.push(...renderChildNodes(node.children, depth + 1));
  }

  return lines;
}

function renderChildren(record: ComponentRecord): string[] {
  const lines: string[] = [];

  for (const child of record.children as ChildContent[]) {
    const fn = child.selector.match(/data-fn="([^"]+)"/)?.[1];
    const label = fn ? `<${child.element} data-fn="${fn}">` : `<${child.element}>`;

    lines.push(`- ${tick(label)} — ${child.description}`);

    if (child.attributes.length > 0) {
      lines.push('');
      lines.push(
        ...table(
          ['Attribute', 'Required', 'Type', 'Description'],
          child.attributes.map(a => [tick(a.name), yesNo(a.required), attrType(a), a.description]),
        ).map(l => '  ' + l),
      );
      lines.push('');
    }

    if (child.children) lines.push(...renderChildNodes(child.children, 1));
    lines.push('');
  }

  return lines;
}

function renderCssClasses(record: ComponentRecord): string[] {
  return table(
    ['Class', 'Role', 'Applies to', 'Description'],
    record.cssClasses.map(c => [tick(c.class), tick(c.role), tick(c.appliesTo), c.description]),
  );
}

function renderKeyboard(record: ComponentRecord): string[] {
  return table(
    ['Keys', 'Action', 'When'],
    record.keyboard.map(k => [
      k.keys.map(tick).join(' / '),
      k.action,
      k.when ?? '—',
    ]),
  );
}

function renderAccessibility(record: ComponentRecord): string[] {
  const lines = table(
    ['Part', 'Attributes', 'Description'],
    record.accessibility.aria.map(p => [
      tick(p.part),
      p.attributes.length > 0
        ? p.attributes.map(a => tick(`${a.name}="${a.value}"`)).join(', ')
        : '—',
      p.description,
    ]),
  );

  for (const note of record.accessibility.notes) {
    lines.push('', `> ${note}`);
  }

  return lines;
}

function renderBlockList(blocks: CompiledBlock[]): string[] {
  const lines: string[] = [];

  for (const block of blocks) {
    if (block.type === 'heading') {
      lines.push(`${'#'.repeat(block.level)} ${block.text}`, '');
    } else if (block.type === 'text') {
      lines.push(block.md, '');
    } else if (block.type === 'note') {
      const label = block.variant.charAt(0).toUpperCase() + block.variant.slice(1);

      lines.push(`> **${label}:** ${block.md}`, '');
    } else if (block.type === 'code' || block.type === 'snippet') {
      lines.push('```' + block.lang, block.code.trimEnd(), '```', '');
    } else if (block.type === 'table') {
      lines.push(...table(block.columns, block.rows), '');
    } else if (block.type === 'list') {
      block.items.forEach((item, i) => lines.push(`${block.ordered ? `${i + 1}.` : '-'} ${item}`));
      lines.push('');
    }
  }

  return lines;
}

function renderExamples(recipes: CompiledRecipe[]): string[] {
  const lines: string[] = [];

  for (const recipe of [...recipes].sort((a, b) => a.order - b.order)) {
    lines.push(`### ${recipe.title}`, '');
    lines.push(...renderBlockList(recipe.blocks));
  }

  return lines;
}

function section(title: string, lines: string[]): string[] {
  if (lines.length === 0) return [];

  return [`## ${title}`, '', ...lines, ''];
}

export interface ComponentMdInput {
  record: ComponentRecord;
  recipes: CompiledRecipe[];
  guides: { id: string; title: string }[];
  config: DocsConfig;
  recordsById?: Map<string, ComponentRecord>;
}

export function renderComponentMarkdown(input: ComponentMdInput, profile: MdProfile = 'full'): string {
  const { record, recipes, guides, config, recordsById } = input;
  const lines: string[] = [];

  const handle = record.tag ? `<${record.tag}>` : (record.sources.cssSelectors[0] ?? record.id);

  lines.push(`# ${record.title} (${tick(handle)})`, '', `> ${record.summary}`, '');
  lines.push(`- **Kind:** ${record.kind}`);
  lines.push(`- **Category:** ${record.category}`);
  if (record.status && record.status !== 'stable') {
    lines.push(`- **Status:** ${record.status}`);
  }

  if (record.inherits.length > 0) {
    lines.push(`- **Inherits:** ${record.inherits.map(tick).join(', ')}`);
  }
  lines.push('');

  if (record.status && record.status !== 'stable') {
    const label = record.status.charAt(0).toUpperCase() + record.status.slice(1);
    const note =
      record.statusNote ?? `This component is marked ${record.status} and may change.`;
    lines.push(`> **${label}:** ${note}`, '');
  }

  lines.push(...section('Examples', renderExamples(recipes)));
  lines.push(...section('Attributes', renderAttributes(record)));
  lines.push(...section('Styling Parts (`cls` / `stl`)', renderParts(record)));

  if (profile === 'compact') {
    const shards: string[] = [];

    if (record.cssVars.length > 0) {
      shards.push(`- [CSS Variables (${record.cssVars.length})](${shardMdUrl(config, record.id, 'css-vars')})`);
    }

    if (record.cssClasses.length > 0) {
      shards.push(`- [CSS Classes (${record.cssClasses.length})](${shardMdUrl(config, record.id, 'css-classes')})`);
    }

    if (record.accessibility.aria.length > 0) {
      shards.push(
        `- [Accessibility (${record.accessibility.aria.length} ARIA parts)](${shardMdUrl(config, record.id, 'accessibility')})`,
      );
    }
    lines.push(...section('Reference inventories', shards));
  } else {
    lines.push(...section('CSS Variables', renderCssVars(record)));
  }

  lines.push(...section('i18n Keys', renderI18n(record)));
  lines.push(...section('Icon Keys', renderIcons(record)));
  lines.push(...section('Events', renderEvents(record)));
  lines.push(...section('Methods', renderMethods(record)));
  lines.push(...section('Data Hooks', renderDataHooks(record)));
  lines.push(...section('Child Content', renderChildren(record)));

  if (profile === 'full') {
    lines.push(...section('CSS Classes', renderCssClasses(record)));
  }

  lines.push(...section('Keyboard', renderKeyboard(record)));

  if (profile === 'full') {
    lines.push(...section('Accessibility', renderAccessibility(record)));
  }

  lines.push(...section('Notes', record.notes.map(n => `- ${n}`)));

  if (guides.length > 0) {
    lines.push(
      ...section(
        'Guides',
        guides.map(g => `- [${g.title}](${guideUrl(config, g.id)}.md)`),
      ),
    );
  }

  if (record.related.length > 0) {
    lines.push(
      ...section(
        'Related',
        record.related.map(id => {
          const title = recordsById?.get(id)?.title ?? id;

          return `- [${title}](${fullMdUrl(config, id)})`;
        }),
      ),
    );
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

const SHARD_TITLES: Record<ShardSection, string> = {
  'css-vars': 'CSS Variables',
  'css-classes': 'CSS Classes',
  accessibility: 'Accessibility',
};

export function renderShardMarkdown(
  record: ComponentRecord,
  sectionName: ShardSection,
  config: DocsConfig,
): string {
  const body =
    sectionName === 'css-vars'
      ? renderCssVars(record)
      : sectionName === 'css-classes'
        ? renderCssClasses(record)
        : renderAccessibility(record);
  const lines = [
    `# ${record.title} — ${SHARD_TITLES[sectionName]}`,
    '',
    `> Part of the [${record.title}](${fullMdUrl(config, record.id)}) reference.`,
    '',
    ...body,
  ];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderGuideMarkdown(guide: CompiledGuide): string {
  const lines = [`# ${guide.title}`, '', `> ${guide.summary}`, '', ...renderBlockList(guide.blocks)];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

function renderReleaseBody(release: CompiledRelease): string[] {
  const lines = [
    `> ${release.summary}`,
    '',
    `- **Version:** ${tick(`v${release.version}`)}`,
    `- **Date:** ${release.date}`,
  ];

  if (release.breaking) {
    lines.push('- **Breaking changes:** yes');
  }

  lines.push('');

  if (release.highlights.length > 0) {
    lines.push('## Highlights', '', ...release.highlights.map(h => `- ${h}`), '');
  }

  lines.push(...renderBlockList(release.blocks));

  return lines;
}

export function renderReleaseMarkdown(release: CompiledRelease, config: DocsConfig): string {
  const lines = [
    `# ${release.title}`,
    '',
    `> Part of the [Release Notes](${releasesUrl(config)}.compact.md) index.`,
    '',
    ...renderReleaseBody(release),
  ];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderReleasesCompactMarkdown(index: ReleasesIndex, config: DocsConfig): string {
  const base = releasesUrl(config);
  const lines = [
    '# Release Notes',
    '',
    `> Token-efficient changelog index for ${index.package} (latest: ${tick(`v${index.latest}`)}).`,
    '',
    `- [Full changelog (${index.releases.length})](${base}.md)`,
    `- [Releases JSON](${config.siteUrl}/registry/releases.json)`,
    '',
    '## Versions',
    '',
  ];

  for (const r of index.releases) {
    const tag = r.breaking ? ' *(breaking)*' : '';
    lines.push(`- [v${r.version} — ${r.title}](${releaseMdUrl(config, r.version)}) (${r.date})${tag}: ${r.summary}`);

    for (const h of r.highlights) {
      lines.push(`  - ${h}`);
    }
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderReleasesFullMarkdown(index: ReleasesIndex): string {
  const lines = [
    '# Release Notes',
    '',
    `> Release notes and migration examples for ${index.package} (latest: ${tick(`v${index.latest}`)}).`,
    '',
  ];

  const entries = index.releases.map(r => [`## v${r.version} — ${r.title}`, '', ...renderReleaseBody(r)].join('\n').trimEnd());

  if (entries.length > 0) {
    lines.push(entries.join('\n\n---\n\n'));
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderLlmsIndex(
  config: DocsConfig,
  records: ComponentRecord[],
  guides: { id: string; title: string }[],
  siteName: string,
  utilities?: UtilitiesRegistry,
  runtime?: RuntimeRegistry,
  assets?: AssetsManifest,
  releases?: ReleasesIndex,
): string {
  const statusTag = (r: ComponentRecord) =>
    r.status && r.status !== 'stable' ? ` *(${r.status})*` : '';

  const lines: string[] = [
    `# ${siteName}`,
    '',
    '> Generated documentation for the 0build kit, CSS utilities, and zRuntime.',
    '',
    '## Components',
    '',
    ...records.map(r => `- [${r.title}](${fullMdUrl(config, r.id)})${statusTag(r)}: ${r.summary}`),
    '',
    '## Compact variants',
    '',
    ...records.map(
      r =>
        `- [${r.title} (compact)](${compactMdUrl(config, r.id)})${statusTag(r)}: token-efficient page; CSS variable, class, and ARIA inventories are linked as separate section files.`,
    ),
  ];

  if (utilities) {
    lines.push(
      '',
      '## Utilities',
      '',
      `- [Utilities (compact)](${utilitiesUrl(config)}.compact.md): token-efficient index linking category shards.`,
      `- [Utilities (full)](${utilitiesUrl(config)}.md): complete CSS utility reference.`,
      `- [Utilities JSON](${config.siteUrl}/registry/utilities.json): structured data for tooling and UI.`,
      ...utilities.categories.map(
        cat => `- [Utilities — ${cat.title}](${utilitiesShardUrl(config, cat.id)}): ${cat.summary}`,
      ),
    );
  }

  if (runtime) {
    lines.push(
      '',
      '## Runtime',
      '',
      `- [zRuntime (compact)](${runtimeUrl(config)}.compact.md): token-efficient overview linking topic shards.`,
      `- [zRuntime (full)](${runtimeUrl(config)}.md): complete runtime API, tokens, plugins, and custom rules reference.`,
      `- [zRuntime JSON](${config.siteUrl}/registry/runtime.json): structured data for tooling and UI.`,
      ...RUNTIME_SHARDS.map(
        shard => `- [zRuntime — ${shard}](${runtimeShardUrl(config, shard)})`,
      ),
    );
  }

  lines.push(
    ...(assets
      ? [
          '',
          '## Starter Boilerplates & Assets',
          '',
          `- [Starter Boilerplate (annotated)](${config.siteUrl}/boilerplate.txt): full HTML starter with load order, pack cheat sheet, theme bootstrap, and pinned CDN assets.`,
          `- [Starter Boilerplate (minimal)](${config.siteUrl}/boilerplate-minimal.txt): minimal HTML starter with CSS/JS tags and bootstrap scripts.`,
          `- [Assets Manifest JSON](${config.siteUrl}/registry/assets.json): machine-readable CSS/JS asset manifest pinned to v${assets.version}.`,
        ]
      : []),
    '',
    '## Guides',
    '',
    `- [Guides JSON](${config.siteUrl}/registry/guides.json): structured guide data for tooling and UI.`,
    ...guides.map(g => `- [${g.title}](${guideUrl(config, g.id)}.md)`),
    ...(releases && releases.releases.length > 0
      ? [
          '',
          '## Releases',
          '',
          `- [Release Notes (compact)](${releasesUrl(config)}.compact.md): token-efficient version index and highlights (latest v${releases.latest}).`,
          `- [Release Notes (full)](${releasesUrl(config)}.md): complete changelog and migration examples.`,
          `- [Releases JSON](${config.siteUrl}/registry/releases.json): structured release notes for Astro and tooling.`,
          ...releases.releases.map(
            r => `- [v${r.version}](${releaseMdUrl(config, r.version)}) (${r.date}): ${r.summary}`,
          ),
        ]
      : []),
    '',
    '## Registry',
    '',
    `- [Registry index](${config.siteUrl}/registry/index.json)`,
    ...records.map(r => `- [${r.title} JSON](${registryUrl(config, r.id)})`),
    '',
    '## Bundles',
    '',
    `- [llms-full.txt](${config.siteUrl}/llms-full.txt)`,
    `- [llms-css.txt](${config.siteUrl}/llms-css.txt)`,
    `- [llms-controllers.txt](${config.siteUrl}/llms-controllers.txt)`,
    `- [llms-hwc.txt](${config.siteUrl}/llms-hwc.txt)`,
    ...(utilities ? [`- [llms-utilities.txt](${config.siteUrl}/llms-utilities.txt)`] : []),
    ...(runtime ? [`- [llms-runtime.txt](${config.siteUrl}/llms-runtime.txt)`] : []),
    ...(releases && releases.releases.length > 0 ? [`- [llms-releases.txt](${config.siteUrl}/llms-releases.txt)`] : []),
  );

  return lines.join('\n') + '\n';
}

export function renderLlmsBundle(
  config: DocsConfig,
  records: ComponentRecord[],
  recipesById: Map<string, CompiledRecipe[]>,
  guides: CompiledGuide[],
  kind?: ComponentRecord['kind'],
): string {
  const selected = kind ? records.filter(r => r.kind === kind) : records;
  const recordsById = new Map(records.map(r => [r.id, r]));
  const parts = selected.map(r =>
    renderComponentMarkdown({
      record: r,
      recipes: recipesById.get(r.id) ?? [],
      guides,
      config,
      recordsById,
    }),
  );

  if (!kind) {
    parts.push(...guides.map(g => renderGuideMarkdown(g)));
  }

  return parts.join('\n---\n\n');
}

export function stripDocsOnly(html: string): string {
  let out = html;
  const openRe = /<([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g;

  for (;;) {
    openRe.lastIndex = 0;
    let m: RegExpExecArray | null;
    let removed = false;

    while ((m = openRe.exec(out))) {
      if (!/(?:^|\s)data-docs-only(?:\s|=|$)/.test(m[2])) continue;
      const name = m[1].toLowerCase();
      const start = m.index;
      let end: number;

      if (/\/\s*$/.test(m[2]) || ['input', 'br', 'hr', 'img', 'meta', 'link'].includes(name)) {
        end = start + m[0].length;
      } else {
        const scan = new RegExp(`<(/?)${name}((?:"[^"]*"|'[^']*'|[^>"'])*)>`, 'gi');

        scan.lastIndex = start + m[0].length;
        let depth = 1;
        let s: RegExpExecArray | null;

        end = out.length;

        while ((s = scan.exec(out))) {
          depth += s[1] === '/' ? -1 : 1;

          if (depth === 0) {
            end = s.index + s[0].length;
            break;
          }
        }
      }
      out = out.slice(0, start) + out.slice(end);
      removed = true;
      break;
    }

    if (!removed) break;
  }

  return out.replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '');
}