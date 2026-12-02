import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { loadDocsConfig, registryDir, repoRoot } from './util.ts';
import { bundleCandidates } from './validate-bundle.ts';

const config = loadDocsConfig([]);

function resolves(url: string): boolean {
  const candidates = bundleCandidates(url, config);

  return candidates !== null && candidates.some(c => existsSync(join(repoRoot, registryDir, c)));
}

test('bundle link mapping resolves every llms.txt URL shape', () => {
  assert.ok(resolves(`${config.siteUrl}${config.componentsPath}/command.md`));
  assert.ok(resolves(`${config.siteUrl}${config.componentsPath}/command.compact.md`));
  assert.ok(resolves(`${config.siteUrl}${config.componentsPath}/command/css-vars.md`));
  assert.ok(resolves(`${config.siteUrl}${config.guidesPath}/styling.md`));
  assert.ok(resolves(`${config.siteUrl}/registry/index.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/command.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/assets.json`));
  assert.ok(resolves(`${config.siteUrl}/boilerplate.txt`));
  assert.ok(resolves(`${config.siteUrl}/boilerplate-minimal.txt`));
  assert.ok(resolves(`${config.siteUrl}/llms-full.txt`));
  assert.ok(resolves(`${config.siteUrl}/llms-controllers.txt`));
});

test('bundle link mapping honors custom siteUrl and rejects external/missing targets', () => {
  const custom = { ...config, siteUrl: 'https://preview.example.com' };
  assert.deepEqual(bundleCandidates('https://preview.example.com/docs/utilities/spacing.md', custom), [
    'public/docs/utilities/spacing.md',
    'public/docs/utilities/spacing.md.md',
  ]);
  assert.equal(bundleCandidates('https://example.com/x', config), null);
  assert.ok(!resolves(`${config.siteUrl}${config.componentsPath}/nope.md`));
});
