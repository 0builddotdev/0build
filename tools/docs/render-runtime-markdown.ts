import type { RuntimeRegistry } from '../../src/docs/schema/index.ts';
import type { DocsConfig } from './util.ts';

export const RUNTIME_SHARDS = ['api', 'tokens', 'plugins', 'custom-rules'] as const;
export type RuntimeShard = (typeof RUNTIME_SHARDS)[number];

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

export function runtimeUrl(config: DocsConfig): string {
  return `${config.siteUrl}${config.runtimePath}`;
}

export function runtimeShardUrl(config: DocsConfig, shard: RuntimeShard): string {
  return `${runtimeUrl(config)}/${shard}.md`;
}

function renderApiSection(r: RuntimeRegistry): string[] {
  return [
    '## `window.zRuntime` API',
    '',
    ...table(
      ['Property / Method', 'Kind', 'Signature', 'Description'],
      r.api.map(item => [`\`zRuntime.${item.name}\``, item.kind, `\`${item.signature}\``, item.description]),
    ),
    '',
    '## DOM Events',
    '',
    ...table(
      ['Event', 'Description'],
      r.events.map(ev => [`\`${ev.name}\``, ev.description]),
    ),
  ];
}

function renderTokensSection(r: RuntimeRegistry): string[] {
  return [
    '## Breakpoints',
    '',
    ...table(
      ['Prefix', 'Min-width'],
      r.breakpoints.map(bp => [`\`${bp.key}:\``, `\`${bp.minWidth}\``]),
    ),
    '',
    '## Pseudo-classes',
    '',
    r.pseudoClasses.map(s => `\`${s}\``).join(', '),
    '',
    '## Pseudo-elements',
    '',
    r.pseudoElements.map(s => `\`${s}\``).join(', '),
    '',
    '## Colors & Intensities',
    '',
    `- **Colors (${r.colors.length}):** ${r.colors.map(c => `\`${c}\``).join(', ')}`,
    `- **Intensities (${r.intensities.length}):** ${r.intensities.map(i => `\`${i}\``).join(', ')}`,
    `- **Cascade layers:** ${r.layers.map(l => `\`@layer ${l}\``).join(', ')}`,
  ];
}

function renderPluginsSection(r: RuntimeRegistry): string[] {
  return [
    '## Built-in Plugins (Execution Order)',
    '',
    ...table(
      ['Plugin', 'Source', 'Hooks', 'Config Keys', 'Events', 'Description'],
      r.plugins.map(p => [
        `\`${p.name}\``,
        `\`${p.file}\``,
        p.hooks.length > 0 ? p.hooks.map(h => `\`${h}\``).join(', ') : '—',
        p.configKeys.length > 0 ? p.configKeys.map(k => `\`${k}\``).join(', ') : '—',
        p.events.length > 0 ? p.events.map(e => `\`${e}\``).join(', ') : '—',
        p.description,
      ]),
    ),
    '',
    '## `ZRuntimePlugin` Lifecycle Hooks',
    '',
    ...table(
      ['Hook', 'Signature', 'Description'],
      r.pluginHooks.map(h => [`\`${h.name}\``, `\`${h.signature}\``, h.description]),
    ),
  ];
}

function renderCustomRulesSection(r: RuntimeRegistry): string[] {
  return [
    '## `Rule` Interface Fields',
    '',
    ...table(
      ['Field', 'Type', 'Required', 'Description'],
      r.ruleFields.map(f => [
        `\`${f.name}\``,
        `\`${f.type}\``,
        f.required ? '✓' : '—',
        f.description,
      ]),
    ),
    '',
    '## Cascade Layers',
    '',
    `Generated rules are grouped in order: ${r.layers.map(l => `\`@layer ${l}\``).join(' → ')}.`,
  ];
}

const SHARD_TITLES: Record<RuntimeShard, string> = {
  api: 'API & Events',
  tokens: 'Breakpoints, States & Colors',
  plugins: 'Plugins & Hooks',
  'custom-rules': 'Custom Rules & Layers',
};

export function renderRuntimeCompactMarkdown(
  registry: RuntimeRegistry,
  config: DocsConfig,
): string {
  const lines: string[] = [
    '# zRuntime (Compact)',
    '',
    '> Client-side utility compiler, shorthand expander, and plugin runtime for 0build.',
    '',
    `- Full reference: [runtime.md](${runtimeUrl(config)}.md)`,
    `- Structured JSON: [runtime.json](${config.siteUrl}/registry/runtime.json)`,
    `- Guide: [Runtime Guide](${config.siteUrl}${config.guidesPath}/runtime.md)`,
    '',
    '## Topic Shards',
    '',
    ...table(
      ['Topic', 'Contents', 'Shard'],
      [
        ['API & Events', `${registry.api.length} config/methods/helpers, ${registry.events.length} events`, `[api.md](${runtimeShardUrl(config, 'api')})`],
        ['Tokens', `${registry.breakpoints.length} breakpoints, ${registry.pseudoClasses.length + registry.pseudoElements.length} states, ${registry.colors.length} colors`, `[tokens.md](${runtimeShardUrl(config, 'tokens')})`],
        ['Plugins', `${registry.plugins.length} built-in plugins, ${registry.pluginHooks.length} lifecycle hooks`, `[plugins.md](${runtimeShardUrl(config, 'plugins')})`],
        ['Custom Rules', `${registry.ruleFields.length} Rule fields, ${registry.layers.length} cascade layers`, `[custom-rules.md](${runtimeShardUrl(config, 'custom-rules')})`],
      ],
    ),
  ];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderRuntimeShardMarkdown(
  registry: RuntimeRegistry,
  shard: RuntimeShard,
  config: DocsConfig,
): string {
  const body =
    shard === 'api'
      ? renderApiSection(registry)
      : shard === 'tokens'
        ? renderTokensSection(registry)
        : shard === 'plugins'
          ? renderPluginsSection(registry)
          : renderCustomRulesSection(registry);

  const lines = [
    `# zRuntime — ${SHARD_TITLES[shard]}`,
    '',
    `> Part of the [zRuntime](${runtimeUrl(config)}.md) reference ([compact](${runtimeUrl(config)}.compact.md)).`,
    '',
    ...body,
  ];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export function renderRuntimeFullMarkdown(
  registry: RuntimeRegistry,
  config: DocsConfig,
): string {
  const lines = [
    '# zRuntime Reference',
    '',
    `> Extracted directly from \`src/js/runtime/\` and \`registry/runtime/\`. For token-efficient AI consumption, start with [runtime.compact.md](${runtimeUrl(config)}.compact.md).`,
    '',
    ...renderApiSection(registry),
    '',
    ...renderTokensSection(registry),
    '',
    ...renderPluginsSection(registry),
    '',
    ...renderCustomRulesSection(registry),
  ];

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
