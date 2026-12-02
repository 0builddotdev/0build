import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { AssetsManifestSchema } from '../../src/docs/schema/index.ts';
import {
  BUNDLES,
  buildAssetsManifest,
  renderBoilerplate,
  renderBoilerplateMinimal,
  validateAssetsMetadata,
} from './assets.ts';
import { loadDocsConfig, readJsonFile, registryDir, repoRoot } from './util.ts';

test('assets metadata matches config/base.js BUNDLES with zero drift', () => {
  const { missing, stale } = validateAssetsMetadata();
  assert.deepEqual(missing, []);
  assert.deepEqual(stale, []);
});

test('buildAssetsManifest tracks package.json version, BUNDLES order, and existing dist files', () => {
  const pkg = readJsonFile<{ version: string }>('package.json');
  const config = loadDocsConfig([]);
  const assets = buildAssetsManifest(config);

  assert.ok(AssetsManifestSchema.safeParse(assets).success);
  assert.equal(assets.version, pkg.version);
  assert.equal(assets.cdnBase, `https://cdn.jsdelivr.net/gh/0builddotdev/0build@${pkg.version}/dist`);

  assert.deepEqual(
    assets.js.head.map(j => j.key),
    ['core', 'essentials'],
  );
  assert.equal(assets.js.body[0]?.key, 'runtime');
  assert.deepEqual(
    assets.js.body.filter(j => j.tier === 'pack').map(j => j.key),
    BUNDLES.filter(b => b.tier === 'pack').map(b => b.key),
  );

  const carousel = assets.js.body.find(j => j.key === 'carousel');
  assert.equal(carousel?.status, undefined);
  assert.deepEqual(carousel?.components, ['slider', 'slideshow']);

  for (const css of assets.css) {
    assert.ok(existsSync(join(repoRoot, 'dist', css.path)), `missing dist/${css.path}`);
  }
  for (const js of [...assets.js.head, ...assets.js.body]) {
    assert.ok(existsSync(join(repoRoot, 'dist', js.path)), `missing dist/${js.path}`);
  }
});

test('renderBoilerplate comments out experimental packs and renderBoilerplateMinimal omits them', () => {
  const config = loadDocsConfig([]);
  const baseAssets = buildAssetsManifest(config, '9.9.9');
  const assets = {
    ...baseAssets,
    js: {
      ...baseAssets.js,
      body: baseAssets.js.body.map(j =>
        j.key === 'carousel' ? { ...j, status: 'experimental' as const } : j,
      ),
    },
  };
  const full = renderBoilerplate(assets);
  const minimal = renderBoilerplateMinimal(assets);

  for (const text of [full, minimal]) {
    assert.ok(text.includes('<html class="z-not-ready" lang="en">'));
    assert.ok(text.includes('__Z_THEME__'));
    assert.ok(text.includes('zRuntime.debug = true;'));
    assert.ok(!text.includes('0.8.3'));

    for (const css of assets.css) {
      assert.ok(text.includes(`https://cdn.jsdelivr.net/gh/0builddotdev/0build@9.9.9/dist/${css.path}`));
    }
    for (const js of [...assets.js.head, ...assets.js.body.filter(b => b.status !== 'experimental')]) {
      assert.ok(text.includes(`https://cdn.jsdelivr.net/gh/0builddotdev/0build@9.9.9/dist/${js.path}`));
    }
  }

  for (const exp of assets.js.body.filter(b => b.status === 'experimental')) {
    const url = `https://cdn.jsdelivr.net/gh/0builddotdev/0build@9.9.9/dist/${exp.path}`;
    assert.ok(full.includes(url), `full boilerplate should include commented ${exp.path}`);
    assert.ok(full.includes('<!-- EXPERIMENTAL'), `full boilerplate should label experimental pack`);
    assert.ok(full.includes('[EXPERIMENTAL]'), `cheat sheet should tag experimental pack`);
    assert.ok(!minimal.includes(url), `minimal boilerplate must omit experimental ${exp.path}`);
  }

  assert.ok(full.includes('PACK CHEAT SHEET'));
  assert.ok(!minimal.includes('PACK CHEAT SHEET'));
  assert.ok(!minimal.includes('LOAD ORDER / DEPENDENCIES'));
});

test('llms-controllers.txt bundle is populated with controller components', () => {
  const abs = join(repoRoot, registryDir, 'public/llms-controllers.txt');
  assert.ok(existsSync(abs), 'llms-controllers.txt must exist');
  const text = readFileSync(abs, 'utf8');
  assert.ok(text.length > 0, 'llms-controllers.txt must not be empty');
  assert.ok(text.includes('# Accordion'));
  assert.ok(text.includes('# Switcher'));
});
