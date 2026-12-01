import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { ComponentRecordSchema } from '../../src/docs/schema/index.ts';
import { buildRecord } from './build-registry.ts';
import { CANARY_IDS, components, type ComponentSource } from './components.ts';
import { extractCssFacts } from './extract-css.ts';
import { cssOnlyFacts, extractTsFacts, singletonFacts } from './extract-ts.ts';
import type { Facts } from './resolve.ts';
import { loadDocsConfig, repoRoot, sortKeys } from './util.ts';

function extract(source: ComponentSource): Facts {
  const ts = source.ts
    ? extractTsFacts(source)
    : source.singleton
      ? singletonFacts(source)
      : cssOnlyFacts(source);
  const clsDefaults = ts.parts.items.map(item => item.defaultCls).filter(Boolean);
  const css = extractCssFacts(source, ts.tag, clsDefaults);
  return { ...ts, ...css };
}

function golden(name: string): unknown {
  return JSON.parse(readFileSync(join(repoRoot, 'tools/docs/__golden__', name), 'utf8'));
}

const config = loadDocsConfig([]);
const canarySet = new Set<string>(CANARY_IDS);
const extractedCache = new Map<string, Facts>();
const recordCache = new Map<string, ReturnType<typeof buildRecord>>();

function getExtracted(source: ComponentSource): Facts {
  let cached = extractedCache.get(source.id);
  if (!cached) {
    cached = extract(source);
    extractedCache.set(source.id, cached);
  }
  return cached;
}

function getRecord(source: ComponentSource) {
  let cached = recordCache.get(source.id);
  if (!cached) {
    cached = buildRecord(source.id, getExtracted(source), config);
    recordCache.set(source.id, cached);
  }
  return cached;
}

for (const source of components) {
  if (canarySet.has(source.id)) {
    test(`${source.id}: extraction matches the golden file`, () => {
      assert.deepEqual(sortKeys(getExtracted(source)), golden(`${source.id}.extracted.json`));
    });

    test(`${source.id}: compiled record matches the golden file`, () => {
      assert.deepEqual(sortKeys(getRecord(source)), golden(`${source.id}.component.json`));
    });
  }

  test(`${source.id}: compiled record validates against the component schema`, () => {
    assert.ok(ComponentRecordSchema.safeParse(getRecord(source)).success);
  });

  test(`${source.id}: every cssVar has a resolved scope`, () => {
    const facts = getExtracted(source);
    for (const v of facts.cssVars) {
      assert.ok(v.scope.length > 0, `${v.name} has no scope`);
    }
  });
}

test('extraction is deterministic across runs for canary archetypes', () => {
  for (const id of CANARY_IDS) {
    const source = components.find(c => c.id === id);
    assert.ok(source);
    const a = JSON.stringify(sortKeys(extract(source)));
    const b = JSON.stringify(sortKeys(extract(source)));
    assert.equal(a, b, source.id);
  }
});
