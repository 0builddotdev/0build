import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { compileGuides, compileRecipes } from './build-bundle.ts';
import { buildRecord } from './build-registry.ts';
import { components } from './components.ts';
import {
  renderComponentMarkdown,
  renderGuideMarkdown,
  stripDocsOnly,
  type DocsConfig,
} from './render-markdown.ts';
import type { Facts } from './resolve.ts';
import { docsDir, readJsonFile, repoRoot } from './util.ts';

const config = readJsonFile<DocsConfig>(`${docsDir}/docs.config.json`);
const guides = compileGuides();
const records = components.map(c =>
  buildRecord(c.id, readJsonFile<Facts>(`tools/docs/__golden__/${c.id}.extracted.json`)),
);
const recordsById = new Map(records.map(r => [r.id, r]));
const recipesById = new Map(components.map(c => [c.id, compileRecipes(c.id)]));

function md(id: string, profile: 'full' | 'compact' = 'full'): string {
  const record = recordsById.get(id);

  assert.ok(record);

  return renderComponentMarkdown(
    { record, recipes: recipesById.get(id) ?? [], guides, config, recordsById },
    profile,
  );
}

for (const c of components) {
  test(`${c.id}: markdown matches the golden file`, () => {
    // Normalize CRLF so a Windows autocrlf checkout of the LF goldens still compares equal.
    const golden = readFileSync(join(repoRoot, `tools/docs/__golden__/${c.id}.md`), 'utf8').replace(
      /\r\n/g,
      '\n',
    );

    assert.equal(md(c.id).replace(/\r\n/g, '\n'), golden);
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
  assert.ok(compact.includes('https://0build.dev/docs/components/command/css-vars.md'));
  assert.ok(compact.includes('https://0build.dev/docs/components/command/css-classes.md'));
  assert.ok(compact.includes('https://0build.dev/docs/components/command/accessibility.md'));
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