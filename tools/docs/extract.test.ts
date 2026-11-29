import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { ComponentRecordSchema } from '../../src/docs/schema/index.ts';
import { buildRecord } from './build-registry.ts';
import { components, type ComponentSource } from './components.ts';
import { extractCssFacts } from './extract-css.ts';
import { cssOnlyFacts, extractTsFacts, singletonFacts } from './extract-ts.ts';
import { repoRoot, sortKeys } from './util.ts';

function extract(source: ComponentSource) {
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

for (const source of components) {
  test(`${source.id}: extraction matches the golden file`, () => {
    assert.deepEqual(sortKeys(extract(source)), golden(`${source.id}.extracted.json`));
  });

  test(`${source.id}: compiled record matches the golden file`, () => {
    const record = buildRecord(source.id, extract(source));
    assert.deepEqual(sortKeys(record), golden(`${source.id}.component.json`));
  });

  test(`${source.id}: compiled record validates against the component schema`, () => {
    const record = buildRecord(source.id, extract(source));
    assert.ok(ComponentRecordSchema.safeParse(record).success);
  });

  test(`${source.id}: every cssVar has a resolved scope`, () => {
    const facts = extract(source);
    for (const v of facts.cssVars) {
      assert.ok(v.scope.length > 0, `${v.name} has no scope`);
    }
  });
}

test('extraction is deterministic across runs', () => {
  for (const source of components) {
    const a = JSON.stringify(sortKeys(extract(source)));
    const b = JSON.stringify(sortKeys(extract(source)));
    assert.equal(a, b, source.id);
  }
});
