import type {
  UtilitiesRegistry,
  UtilityCategory,
  UtilityGroup,
  UtilityRule,
} from '../../src/docs/schema/index.ts';
import type { DocsConfig } from './util.ts';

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

function formatDecls(rule: UtilityRule): string {
  return rule.declarations.map(d => `\`${d.prop}: ${d.value}\``).join(', ');
}

function formatFlags(rule: UtilityRule): string {
  const flags: string[] = [];
  if (rule.scaled) flags.push('scaled');
  if (rule.dark) flags.push('dark');
  if (rule.opacity) flags.push('/o');
  return flags.length > 0 ? flags.join(', ') : '—';
}

function renderGroup(group: UtilityGroup): string[] {
  const lines: string[] = [`## ${group.title}`, ''];

  const meta: string[] = [];
  if (group.responsive) meta.push('responsive (`sm:`–`2xl:`)');
  meta.push(`sources: ${group.sources.map(s => `\`${s}\``).join(', ')}`);
  lines.push(`> ${meta.join(' · ')}`, '');

  for (const note of group.notes) {
    lines.push(`- ${note}`);
  }
  if (group.notes.length > 0) lines.push('');

  const vd = group.rules.filter(r => r.kind === 'value-driven');
  const cc = group.rules.filter(r => r.kind === 'constant');

  if (vd.length > 0) {
    lines.push('### Value-driven', '');
    lines.push(
      ...table(
        ['Selector', 'Style', 'Variables', 'Flags'],
        vd.map(r => [
          `\`${r.selector}\``,
          formatDecls(r),
          r.variables.length > 0 ? r.variables.map(v => `\`${v}\``).join(', ') : '—',
          formatFlags(r),
        ]),
      ),
      '',
    );
  }

  if (cc.length > 0) {
    lines.push('### Constants', '');
    lines.push(
      ...table(
        ['Selector', 'Style', 'Layer'],
        cc.map(r => [`\`${r.selector}\``, formatDecls(r), `\`${r.layer}\``]),
      ),
      '',
    );
  }

  return lines;
}

export function utilitiesUrl(config: DocsConfig): string {
  return `${config.siteUrl}${config.utilitiesPath}`;
}

export function utilitiesShardUrl(config: DocsConfig, categoryId: string): string {
  return `${utilitiesUrl(config)}/${categoryId}.md`;
}

export function renderUtilitiesCompactMarkdown(
  registry: UtilitiesRegistry,
  config: DocsConfig,
): string {
  const lines: string[] = [
    '# Utilities (Compact)',
    '',
    '> Token-efficient index of 0build CSS utilities. Each category links to its focused shard; structured JSON is available for tooling and UI rendering.',
    '',
    `- Full reference: [utilities.md](${utilitiesUrl(config)}.md)`,
    `- Structured JSON: [utilities.json](${config.siteUrl}/registry/utilities.json)`,
    `- Guide: [Utilities Guide](${config.siteUrl}${config.guidesPath}/utilities.md)`,
    '',
    '## Syntax quick reference',
    '',
    ...table(
      ['Pattern', 'Example', 'Meaning'],
      [
        ['`class` + `--var`', '`class="m" style="--m: 4"`', 'Scaled by `var(--spacing)`'],
        ['`[class]` + `--var`', '`class="[m]" style="--m: 4px"`', 'Raw CSS value without spacing scale'],
        ['`class=val`', '`class="p=4 bg=pink-500"`', 'Runtime inline-var shorthand'],
        ['`dark:`', '`class="dark:bg" style="--dark-bg: #111"`', 'Scoped to `.dark` ancestor'],
        ['`/o`', '`class="bg/o" style="--bg: red; --bg-o: 50%"`', '`color-mix` opacity modifier'],
        ['`bp:class`', '`class="md:m" style="--md-m: 8"`', 'Breakpoint prefix (`sm`, `md`, `lg`, `xl`, `2xl`)'],
        ['`[prop]={val}`', '`class="[writing-mode]={vertical-lr}"`', 'Arbitrary CSS property via runtime'],
      ],
    ),
    '',
    '## Categories',
    '',
    ...table(
      ['Category', 'Groups', 'Rules', 'Summary', 'Shard'],
      registry.categories.map(cat => {
        const ruleCount = cat.groups.reduce((n, g) => n + g.rules.length, 0);
        return [
          cat.title,
          String(cat.groups.length),
          String(ruleCount),
          cat.summary,
          `[${cat.id}.md](${utilitiesShardUrl(config, cat.id)})`,
        ];
      }),
    ),
  ];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderUtilityCategoryMarkdown(
  category: UtilityCategory,
  config: DocsConfig,
): string {
  const lines: string[] = [
    `# Utilities — ${category.title}`,
    '',
    `> ${category.summary}`,
    '',
    `- Compact index: [utilities.compact.md](${utilitiesUrl(config)}.compact.md)`,
    `- Full reference: [utilities.md](${utilitiesUrl(config)}.md)`,
    `- JSON: [utilities/${category.id}.json](${config.siteUrl}/registry/utilities/${category.id}.json)`,
    '',
  ];

  for (const group of category.groups) {
    lines.push(...renderGroup(group));
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderUtilitiesFullMarkdown(
  registry: UtilitiesRegistry,
  config: DocsConfig,
): string {
  const lines: string[] = [
    '# Utilities Reference',
    '',
    `> Complete reference across ${registry.categories.length} categories. For smaller AI context windows, start with [utilities.compact.md](${utilitiesUrl(config)}.compact.md).`,
    '',
  ];

  for (const cat of registry.categories) {
    lines.push(`# ${cat.title}`, '', `> ${cat.summary}`, '');
    for (const group of cat.groups) {
      lines.push(...renderGroup(group));
    }
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
