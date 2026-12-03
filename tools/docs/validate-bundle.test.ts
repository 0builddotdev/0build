import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { components } from './components.ts';
import { isDeprecatedComponent, loadDocsConfig, readJsonFile, registryDir, repoRoot } from './util.ts';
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
  assert.ok(resolves(`${config.siteUrl}${config.guidesPath}/gradients.md`));
  assert.ok(resolves(`${config.siteUrl}${config.releasesPath}.compact.md`));
  assert.ok(resolves(`${config.siteUrl}${config.releasesPath}.md`));
  assert.ok(resolves(`${config.siteUrl}${config.releasesPath}/0.8.8.md`));
  assert.ok(resolves(`${config.siteUrl}/registry/index.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/command.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/guides.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/guides/gradients.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/releases.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/releases/0.8.8.json`));
  assert.ok(resolves(`${config.siteUrl}/registry/assets.json`));
  assert.ok(resolves(`${config.siteUrl}/boilerplate.txt`));
  assert.ok(resolves(`${config.siteUrl}/boilerplate-minimal.txt`));
  assert.ok(resolves(`${config.siteUrl}/llms-full.txt`));
  assert.ok(resolves(`${config.siteUrl}/llms-controllers.txt`));
  assert.ok(resolves(`${config.siteUrl}/llms-releases.txt`));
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

test('deprecated components are excluded from published docs, registry, llms bundles, and manifest', () => {
  const deprecatedIds = components.filter(c => isDeprecatedComponent(c.id)).map(c => c.id);
  assert.ok(deprecatedIds.includes('leader'));
  assert.ok(deprecatedIds.includes('placeholder'));
  assert.ok(deprecatedIds.includes('spinner'));

  const registryIndex = readJsonFile<{
    components: { id: string }[];
    cssVars: { component: string }[];
  }>(`${registryDir}/data/registry.json`);
  const manifest = readJsonFile<{ files: Record<string, string> }>(`${registryDir}/manifest.json`);
  const llms = readFileSync(join(repoRoot, registryDir, 'public/llms.txt'), 'utf8');
  const llmsCss = readFileSync(join(repoRoot, registryDir, 'public/llms-css.txt'), 'utf8');

  for (const id of deprecatedIds) {
    assert.ok(!existsSync(join(repoRoot, registryDir, `data/components/${id}.json`)));
    assert.ok(!existsSync(join(repoRoot, registryDir, `public/registry/${id}.json`)));
    assert.ok(!existsSync(join(repoRoot, registryDir, `public/docs/components/${id}.md`)));
    assert.ok(!existsSync(join(repoRoot, registryDir, `public/docs/components/${id}.compact.md`)));
    assert.ok(!registryIndex.components.some(c => c.id === id));
    assert.ok(!registryIndex.cssVars.some(v => v.component === id));
    assert.ok(!llms.includes(`${config.componentsPath}/${id}.md`));
    assert.ok(!llms.includes(`/registry/${id}.json`));
    assert.ok(!llmsCss.includes(`(${config.componentsPath}/${id}`));
    assert.ok(!Object.keys(manifest.files).some(k => k.includes(`/${id}.`) || k.includes(`/${id}/`)));
  }
});
