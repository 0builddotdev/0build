import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  BREAKPOINTS,
  COLORS,
  PSEUDO_CLASSES,
  PSEUDO_ELEMENTS,
} from '../../registry/runtime/common.ts';
import {
  RuntimeRegistrySchema,
  UtilitiesRegistrySchema,
} from '../../src/docs/schema/index.ts';
import { extractRuntime } from './extract-runtime.ts';
import {
  discoverUtilityBasenames,
  extractUtilities,
  validateCategoryCoverage,
} from './extract-utilities.ts';
import {
  RUNTIME_SHARDS,
  renderRuntimeCompactMarkdown,
  renderRuntimeFullMarkdown,
  renderRuntimeShardMarkdown,
} from './render-runtime-markdown.ts';
import {
  renderUtilitiesCompactMarkdown,
  renderUtilitiesFullMarkdown,
  renderUtilityCategoryMarkdown,
} from './render-utilities-markdown.ts';
import { loadDocsConfig } from './util.ts';

test('utilities category mapping covers 100% of CSS basenames without drift', () => {
  const coverage = validateCategoryCoverage();
  assert.deepEqual(coverage.uncategorized, []);
  assert.deepEqual(coverage.stale, []);
  assert.deepEqual(coverage.duplicate, []);
});

test('extractUtilities extracts all groups including size and validates against schema', () => {
  const config = loadDocsConfig([]);
  const registry = extractUtilities(config);
  assert.ok(UtilitiesRegistrySchema.safeParse(registry).success);

  const allGroups = registry.categories.flatMap(c => c.groups);
  assert.equal(allGroups.length, discoverUtilityBasenames().length);

  const sizeGroup = allGroups.find(g => g.id === 'size');
  assert.ok(sizeGroup, 'size utility group must be extracted');
  assert.ok(sizeGroup.sources.includes('src/css/value-driven/size.css'));
  assert.ok(sizeGroup.sources.includes('src/css/constants/size.css'));
  assert.ok(sizeGroup.rules.some(r => r.selector === '.size' && r.scaled));
  assert.ok(sizeGroup.rules.some(r => r.selector === '.[size]' && !r.scaled));

  const compact = renderUtilitiesCompactMarkdown(registry, config);
  assert.ok(compact.includes(`${config.siteUrl}${config.utilitiesPath}/sizing.md`));

  const sizingCat = registry.categories.find(c => c.id === 'sizing');
  assert.ok(sizingCat);
  const shard = renderUtilityCategoryMarkdown(sizingCat, config);
  assert.ok(shard.includes('## Size'));

  const full = renderUtilitiesFullMarkdown(registry, config);
  assert.ok(full.includes('# Sizing'));
});

test('extractRuntime stays synced with common.ts and plugin pipeline', () => {
  const config = loadDocsConfig([]);
  const registry = extractRuntime(config);
  assert.ok(RuntimeRegistrySchema.safeParse(registry).success);

  assert.deepEqual(
    registry.breakpoints.map(b => b.key),
    Object.keys(BREAKPOINTS),
  );
  assert.deepEqual(registry.pseudoClasses, PSEUDO_CLASSES);
  assert.ok(registry.pseudoClasses.includes(':focus-visible'));
  assert.deepEqual(registry.pseudoElements, PSEUDO_ELEMENTS);
  assert.deepEqual(registry.colors, COLORS);
  for (const color of ['taupe', 'mauve', 'mist', 'olive']) {
    assert.ok(registry.colors.includes(color));
  }

  assert.deepEqual(
    registry.plugins.map(p => p.name),
    [
      'cls-prevention',
      'custom-rules',
      'inline-vars',
      'dom-extractor',
      'safelist',
      'arbitrary-properties',
    ],
  );

  const compact = renderRuntimeCompactMarkdown(registry, config);
  for (const shard of RUNTIME_SHARDS) {
    assert.ok(compact.includes(`${config.siteUrl}${config.runtimePath}/${shard}.md`));
    const shardMd = renderRuntimeShardMarkdown(registry, shard, config);
    assert.ok(shardMd.startsWith('# zRuntime'));
  }

  const full = renderRuntimeFullMarkdown(registry, config);
  assert.ok(full.includes('arbitrary-properties'));
});

test('loadDocsConfig honors CLI --site-url override and renders custom domain', () => {
  const custom = loadDocsConfig(['--site-url', 'https://preview.0build.dev/']);
  assert.equal(custom.siteUrl, 'https://preview.0build.dev');

  const utilReg = extractUtilities(custom);
  const utilCompact = renderUtilitiesCompactMarkdown(utilReg, custom);
  assert.ok(utilCompact.includes('https://preview.0build.dev/docs/utilities/spacing.md'));
  assert.ok(utilCompact.includes('https://preview.0build.dev/registry/utilities.json'));

  const rtReg = extractRuntime(custom);
  const rtCompact = renderRuntimeCompactMarkdown(rtReg, custom);
  assert.ok(rtCompact.includes('https://preview.0build.dev/docs/runtime/plugins.md'));
});
