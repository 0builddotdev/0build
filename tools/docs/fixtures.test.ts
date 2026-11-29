import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { ComponentSource } from './components.ts';
import { extractCssFacts } from './extract-css.ts';
import { extractTsFacts, singletonFacts } from './extract-ts.ts';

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

test('fixture: attribute-selector roots are scoped and plain var chains resolve affects', () => {
  const source: ComponentSource = {
    id: 'css-attr-transitive',
    ts: null,
    css: ['tools/docs/__fixtures__/css-attr-transitive.css'],
    cssSelectors: ['.z-fix-attr', '.z-fix-attr-*'],
  };
  const facts = extractCssFacts(source, null, []);
  const byClass = new Map(facts.cssClasses.map(c => [c.class, c]));
  const byVar = new Map(facts.cssVars.map(v => [v.name, v]));

  assert.equal(byClass.get('.z-fix-attr')?.role, 'root');
  assert.ok(byVar.get('--z-fix-attr-display'), '[class*=…] base rule is scoped');
  assert.deepEqual(byVar.get('--z-fix-attr-display')?.affects, ['display']);
  assert.deepEqual(byVar.get('--z-fix-attr-gap')?.affects, ['margin']);
  assert.deepEqual(byVar.get('--z-fix-attr-pad')?.affects, ['padding']);
});

test('fixture: data-source contract lists optgroup data-keywords', () => {
  const facts = extractTsFacts(fixture('data-source-contract'));
  const dataSource = facts.children.find(c => c.id === 'data-source');
  assert.ok(dataSource);
  const group = dataSource.children?.find(c => c.element === 'optgroup');
  assert.ok(group?.attributes?.some(a => a.name === 'data-keywords'));
  const option = group?.children?.find(c => c.element === 'option');
  assert.ok(option?.attributes?.some(a => a.name === 'data-keywords'));
});

function singletonFixture(name: string, scope: string, api?: string): ComponentSource {
  return {
    id: name,
    ts: null,
    css: [],
    cssSelectors: [],
    singleton: { file: `tools/docs/__fixtures__/${name}.ts`, scope, api },
  };
}

test('fixture: singleton literal events are filtered by the scope prefix', () => {
  const facts = singletonFacts(
    singletonFixture('singleton-driver', '.z-fix-single'),
    'tools/docs/__fixtures__/singleton-delegate.ts',
  );

  assert.equal(facts.kind, 'css');
  assert.deepEqual(
    facts.events.map(e => e.name),
    ['z-fix-single:before-hide', 'z-fix-single:hide'],
  );
  assert.equal(facts.events[0].cancelable, true);
  assert.equal(facts.events[0].bubbles, true);
  assert.deepEqual(facts.events[0].detail?.fields.map(f => f.name), ['target', 'trigger']);
  assert.equal(facts.events[1].cancelable, false);
});

test('fixture: singleton delegate hooks are scoped to the driving class', () => {
  const facts = singletonFacts(
    singletonFixture('singleton-driver', '.z-fix-single'),
    'tools/docs/__fixtures__/singleton-delegate.ts',
  );
  const byAttr = new Map(facts.dataHooks.map(h => [h.attribute, h]));

  assert.equal(byAttr.get('data-fix-close')?.role, 'trigger');
  assert.equal(byAttr.get('data-fix-close')?.appliesTo, 'external-trigger');
  assert.equal(byAttr.get('data-fix-dismissible')?.role, 'marker');
  assert.ok(!byAttr.has('data-fix-toggle'), 'generic toggle branch is not alert-scoped');
});

test('fixture: singleton function-wrapper events and config/marker hooks', () => {
  const facts = singletonFacts(singletonFixture('singleton-wrapper', '.z-fix-wrap'));

  assert.deepEqual(
    facts.events.map(e => e.name),
    ['z-fix-wrap:hide', 'z-fix-wrap:show'],
  );
  const byAttr = new Map(facts.dataHooks.map(h => [h.attribute, h]));
  assert.equal(byAttr.get('data-fix-wrap')?.role, 'config');
  assert.equal(byAttr.get('data-fix-wrap')?.appliesTo, 'external-trigger');
  assert.equal(byAttr.get('data-side')?.role, 'marker');
  assert.equal(byAttr.get('data-side')?.appliesTo, 'descendant');
});

test('fixture: singleton API interface members become methods', () => {
  const facts = singletonFacts(singletonFixture('singleton-api', '.z-fix-api', 'ZFixtureApi'));

  assert.deepEqual(facts.events, []);
  assert.deepEqual(
    facts.methods.map(m => m.name),
    ['config', 'dismiss', 'message', 'success'],
  );
  const dismiss = facts.methods.find(m => m.name === 'dismiss');
  assert.equal(dismiss?.params[0].optional, true);
  assert.equal(dismiss?.from, undefined, 'API members are not inherited bases');
  assert.equal(facts.sources.singleton?.api, 'ZFixtureApi');
});

test('singleton model: alert dismissal facts from close.ts + toggle delegate', () => {
  const facts = singletonFacts({
    id: 'alert',
    ts: null,
    css: [],
    cssSelectors: [],
    singleton: { file: 'src/js/singletons/close.ts', scope: '.z-alert' },
  });
  const byName = new Map(facts.events.map(e => [e.name, e]));
  const byAttr = new Map(facts.dataHooks.map(h => [h.attribute, h]));

  assert.equal(byName.get('z-alert:before-hide')?.cancelable, true);
  assert.equal(byName.get('z-alert:before-hide')?.bubbles, true);
  assert.deepEqual(byName.get('z-alert:before-hide')?.detail?.fields.map(f => f.name), [
    'target',
    'trigger',
  ]);
  assert.equal(byName.get('z-alert:hide')?.cancelable, false);
  assert.ok(!byName.has('z-close:before'), 'generic close-system events stay out of alert');
  assert.equal(byAttr.get('data-close')?.role, 'trigger');
  assert.equal(byAttr.get('data-close')?.appliesTo, 'external-trigger');
  assert.equal(byAttr.get('data-dismissible')?.role, 'marker');
  assert.ok(!byAttr.has('data-toggle'));
  assert.ok(!byAttr.has('data-open'));
});

test('singleton model: tooltip wrapper events and data-tooltip config', () => {
  const facts = singletonFacts({
    id: 'tooltip',
    ts: null,
    css: [],
    cssSelectors: [],
    singleton: { file: 'src/js/singletons/tooltip.ts', scope: '.z-tooltip' },
  });
  const byName = new Map(facts.events.map(e => [e.name, e]));
  const byAttr = new Map(facts.dataHooks.map(h => [h.attribute, h]));

  assert.ok(byName.get('z-tooltip:show'));
  assert.ok(byName.get('z-tooltip:hide'));
  assert.equal(byAttr.get('data-tooltip')?.role, 'config');
  assert.equal(byAttr.get('data-side')?.role, 'marker');
});

test('singleton model: toast API surface without DOM events', () => {
  const facts = singletonFacts({
    id: 'toast',
    ts: null,
    css: [],
    cssSelectors: [],
    singleton: { file: 'src/js/singletons/toast.ts', scope: '.z-toast', api: 'ZToast' },
  });
  const names = facts.methods.map(m => m.name);

  assert.deepEqual(facts.events, []);
  for (const member of ['message', 'success', 'danger', 'promise', 'update', 'dismiss', 'config']) {
    assert.ok(names.includes(member), `ZToast.${member} is extracted`);
  }
  const byAttr = new Map(facts.dataHooks.map(h => [h.attribute, h]));
  assert.equal(byAttr.get('data-status')?.role, 'marker');
});
