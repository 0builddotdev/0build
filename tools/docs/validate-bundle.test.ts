import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import type { DocsConfig } from './render-markdown.ts';
import { docsDir, readJsonFile, registryDir, repoRoot } from './util.ts';
import { bundleCandidates } from './validate-bundle.ts';

const config = readJsonFile<DocsConfig>(`${docsDir}/docs.config.json`);

function resolves(url: string): boolean {
  const candidates = bundleCandidates(url, config);

  return candidates !== null && candidates.some(c => existsSync(join(repoRoot, registryDir, c)));
}

test('bundle link mapping resolves every llms.txt URL shape', () => {
  assert.ok(resolves('https://0build.dev/docs/components/command.md'));
  assert.ok(resolves('https://0build.dev/docs/components/command.compact.md'));
  assert.ok(resolves('https://0build.dev/docs/components/command/css-vars.md'));
  assert.ok(resolves('https://0build.dev/docs/guides/styling.md'));
  assert.ok(resolves('https://0build.dev/registry/index.json'));
  assert.ok(resolves('https://0build.dev/registry/command.json'));
  assert.ok(resolves('https://0build.dev/llms-full.txt'));
});

test('bundle link mapping rejects external and missing targets', () => {
  assert.equal(bundleCandidates('https://example.com/x', config), null);
  assert.ok(!resolves('https://0build.dev/docs/components/nope.md'));
});