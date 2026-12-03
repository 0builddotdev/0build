import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { compileGuides, compileRecipes, compileReleases } from './build-bundle.ts';
import { buildRecord } from './build-registry.ts';
import { CANARY_IDS, components } from './components.ts';
import {
  renderComponentMarkdown,
  renderGuideMarkdown,
  renderLlmsIndex,
  renderReleaseMarkdown,
  renderReleasesCompactMarkdown,
  stripDocsOnly,
} from './render-markdown.ts';
import type { Facts } from './resolve.ts';
import { loadDocsConfig, readJsonFile, registryDir, repoRoot } from './util.ts';

const config = loadDocsConfig([]);
const guides = compileGuides();
const records = components.map(c =>
  buildRecord(c.id, readJsonFile<Facts>(`${registryDir}/extracted/${c.id}.json`), config),
);
const recordsById = new Map(records.map(r => [r.id, r]));
const recipesById = new Map(components.map(c => [c.id, compileRecipes(c.id)]));

function md(id: string, profile: 'full' | 'compact' = 'full', cfg = config): string {
  const record = recordsById.get(id);

  assert.ok(record);

  return renderComponentMarkdown(
    { record, recipes: recipesById.get(id) ?? [], guides, config: cfg, recordsById },
    profile,
  );
}

for (const id of CANARY_IDS) {
  test(`${id}: markdown matches the golden file`, () => {
    // Normalize CRLF so a Windows autocrlf checkout of the LF goldens still compares equal.
    const golden = readFileSync(join(repoRoot, `tools/docs/__golden__/${id}.md`), 'utf8').replace(
      /\r\n/g,
      '\n',
    );

    assert.equal(md(id).replace(/\r\n/g, '\n'), golden);
  });
}

test('markdown rendering is deterministic', () => {
  assert.equal(md('command'), md('command'));
});

test('compact omits the inventory sections and links their shards', () => {
  const compact = md('command', 'compact');
  const full = md('command');

  for (const heading of ['## CSS Variables', '## CSS Classes', '## Accessibility']) {
    assert.ok(!compact.includes(heading), `compact must omit ${heading}`);
    assert.ok(full.includes(heading), `full must keep ${heading}`);
  }
  assert.ok(compact.includes('## Reference inventories'));
  assert.ok(compact.includes(`${config.siteUrl}${config.componentsPath}/command/css-vars.md`));
  assert.ok(compact.includes(`${config.siteUrl}${config.componentsPath}/command/css-classes.md`));
  assert.ok(compact.includes(`${config.siteUrl}${config.componentsPath}/command/accessibility.md`));
});

test('custom siteUrl is honored across component markdown and llms index', () => {
  const custom = { ...config, siteUrl: 'https://preview.example.com' };
  const compact = md('command', 'compact', custom);
  const index = renderLlmsIndex(custom, records, guides, '0build');

  assert.ok(compact.includes('https://preview.example.com/docs/components/command/css-vars.md'));
  assert.ok(!compact.includes('https://0build.dev/'));
  assert.ok(index.includes('https://preview.example.com/registry/index.json'));
  assert.ok(index.includes('https://preview.example.com/llms-full.txt'));
});

test('experimental status renders callout in component markdown and tag in llms index', () => {
  const base = recordsById.get('slider');
  assert.ok(base);
  const expRecord = {
    ...base,
    status: 'experimental' as const,
    statusNote: 'Under active stabilization.',
  };
  const expRecordsById = new Map(recordsById);
  expRecordsById.set('slider', expRecord);
  const expRecords = records.map(r => (r.id === 'slider' ? expRecord : r));
  const expMd = renderComponentMarkdown(
    {
      record: expRecord,
      recipes: recipesById.get('slider') ?? [],
      guides,
      config,
      recordsById: expRecordsById,
    },
    'full',
  );
  const index = renderLlmsIndex(config, expRecords, guides, '0build');

  assert.ok(expMd.includes('- **Status:** experimental'));
  assert.ok(expMd.includes('> **Experimental:**'));
  assert.ok(index.includes('[Slider](') && index.includes('*(experimental)*'));
  assert.ok(index.includes('[Slideshow]('));
});

test('generated markdown carries no demo-only markup', () => {
  for (const c of components) {
    assert.ok(!/<[^>]*\bdata-docs-only\b[^>]*>/.test(md(c.id)));
  }
});

test('stripDocsOnly removes marked elements and keeps the rest', () => {
  const html =
    '<button>Keep</button>\n<span id="out" data-docs-only></span>\n<script data-docs-only>\n  console.log(1);\n</script>\n<z-cmd id="x"></z-cmd>\n';
  const stripped = stripDocsOnly(html);

  assert.ok(!stripped.includes('data-docs-only'));
  assert.ok(stripped.includes('<button>Keep</button>'));
  assert.ok(stripped.includes('<z-cmd id="x"></z-cmd>'));
});

test('guide markdown renders prose, fences, and tables', () => {
  const styling = guides.find(g => g.id === 'styling');

  assert.ok(styling);
  const out = renderGuideMarkdown(styling);

  assert.ok(out.startsWith('# Styling with cls and stl'));
  assert.ok(out.includes('```html'));
  assert.ok(out.includes('| Syntax | Meaning |'));
});

test('gradients guide renders headings cleanly and omits preview-only SVG markup from markdown', () => {
  const gradients = guides.find(g => g.id === 'gradients');

  assert.ok(gradients);
  const codeBlock = gradients.blocks.find(b => b.type === 'code' && b.preview);
  assert.ok(codeBlock && codeBlock.type === 'code');
  assert.ok(codeBlock.preview?.includes('<div class="space-y" style="--space-y: 4">'));
  assert.ok(!codeBlock.preview?.includes('<!-- @code -->'));

  const out = renderGuideMarkdown(gradients);
  assert.ok(out.includes('## Adding a linear gradient'));
  assert.ok(out.includes('## Setting gradient stop positions'));
  assert.ok(!out.includes('<symbol'));
  assert.ok(!out.includes('<!-- @code -->'));
});

test('release notes render token-efficient compact index, shards, and llms links', () => {
  const releases = compileReleases();
  assert.ok(releases.length > 0);
  const index = {
    schemaVersion: 1 as const,
    package: '0build',
    latest: releases[0].version,
    releases,
  };

  const compact = renderReleasesCompactMarkdown(index, config);
  const shard = renderReleaseMarkdown(releases[0], config);
  const llms = renderLlmsIndex(config, records, guides, '0build', undefined, undefined, undefined, index);

  assert.ok(compact.includes(`${config.siteUrl}${config.releasesPath}/${releases[0].version}.md`));
  assert.ok(shard.includes(`Part of the [Release Notes](${config.siteUrl}${config.releasesPath}.compact.md)`));
  assert.ok(llms.includes('## Releases'));
  assert.ok(llms.includes(`${config.siteUrl}/registry/releases.json`));
  assert.ok(llms.includes(`${config.siteUrl}/registry/guides.json`));
  assert.ok(llms.includes(`${config.siteUrl}/llms-releases.txt`));
});
