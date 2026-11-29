import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { ComponentSource } from './components.ts';
import { extractCssFacts } from './extract-css.ts';
import { extractTsFacts } from './extract-ts.ts';

function fixture(name: string): ComponentSource {
  return {
    id: name,
    ts: `tools/docs/__fixtures__/${name}.ts`,
    css: [],
    cssSelectors: [],
  };
}

test('fixture: mixin chain names, kind, and from', () => {
  const facts = extractTsFacts(fixture('mixin-chain'));
  assert.equal(facts.kind, 'hwc');
  assert.equal(facts.tag, 'z-fixture-mixin');
  assert.deepEqual(facts.inherits, ['FakeMixin', 'Hwc']);
  const byName = new Map(facts.attributes.map(a => [a.name, a]));
  assert.equal(byName.get('own')?.from, null);
  assert.equal(byName.get('flagged')?.from, 'FakeMixin');
  assert.equal(byName.get('cls')?.from, 'Hwc');
});

test('fixture: parts from $cls, bracket reads, and partStyle', () => {
  const facts = extractTsFacts(fixture('render-patterns'));
  assert.equal(facts.parts.defaultClsTarget, 'root');
  assert.equal(facts.parts.defaultStlTarget, 'root');
  const byKey = new Map(facts.parts.items.map(p => [p.key, p]));
  assert.deepEqual(byKey.get('root')?.foundIn, ['$cls', 'render']);
  assert.equal(byKey.get('root')?.defaultCls, 'z-fix');
  assert.deepEqual(byKey.get('render-only')?.foundIn, ['render']);
  assert.equal(byKey.get('render-only')?.defaultCls, '');
  assert.equal(byKey.get('render-only')?.supportsStl, true);
  assert.equal(byKey.get('root')?.supportsStl, false);
});

test('fixture: i18n usedIn traces label variables into templates', () => {
  const facts = extractTsFacts(fixture('render-patterns'));
  const key = facts.i18n.find(k => k.key === 'go-label');
  assert.ok(key);
  assert.equal(key.default, 'Go');
  assert.deepEqual(key.usedIn, ['action']);
});

test('fixture: icons builtin and configuredBy', () => {
  const facts = extractTsFacts(fixture('render-patterns'));
  const star = facts.icons.find(i => i.key === 'star');
  assert.ok(star);
  assert.equal(star.builtin, true);
  assert.equal(star.configuredBy, 'icon');
  assert.deepEqual(star.usedIn, ['action']);
});

test('fixture: aria from templates, static vs dynamic', () => {
  const facts = extractTsFacts(fixture('render-patterns'));
  const byPart = new Map(facts.accessibility.aria.map(p => [p.part, p]));
  const root = byPart.get('root');
  assert.ok(root);
  assert.deepEqual(root.attributes, [
    { name: 'aria-label', value: 'Fixture' },
    { name: 'role', value: 'region' },
  ]);
  const action = byPart.get('action');
  assert.ok(action);
  assert.deepEqual(action.attributes, [
    { name: 'aria-label', value: 'dynamic' },
    { name: 'aria-pressed', value: 'dynamic' },
  ]);
});

test('fixture: all four event mechanisms', () => {
  const facts = extractTsFacts(fixture('event-patterns'));
  const byName = new Map(facts.events.map(e => [e.name, e]));

  const change = byName.get('z-fixture-events:change');
  assert.ok(change);
  assert.equal(change.from, 'EmitterMixin');
  assert.equal(change.bubbles, true);
  assert.equal(change.detail?.type, '{ value: string }');

  const beforeFire = byName.get('z-fixture-events:before-fire');
  assert.ok(beforeFire);
  assert.equal(beforeFire.cancelable, true);
  assert.equal(beforeFire.from, undefined);

  const fired = byName.get('z-fixture-events:fired');
  assert.ok(fired);
  assert.equal(fired.cancelable, false);

  const literal = byName.get('z-fixture-events:literal');
  assert.ok(literal);
  assert.equal(literal.detail?.type, '{ n: number }');
});

test('fixture: css class discovery honors every cssSelector root (z-hr case)', () => {
  const source: ComponentSource = {
    id: 'multi-root',
    ts: null,
    css: ['tools/docs/__fixtures__/multi-root.css'],
    cssSelectors: ['.z-fix-multi', '.z-fix-multi-*', '.z-hr-fix'],
  };
  const facts = extractCssFacts(source, null, []);
  const byClass = new Map(facts.cssClasses.map(c => [c.class, c]));

  assert.equal(byClass.get('.z-fix-multi')?.role, 'root');
  assert.ok(byClass.get('.z-fix-multi-alt'), 'wildcard-prefix class is discovered');
  assert.ok(byClass.get('.z-hr-fix'), 'secondary exact-root class is discovered');
  assert.ok(facts.cssVars.some(v => v.name === '--z-hr-fix-color'));
});
