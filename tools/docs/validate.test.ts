import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Override, SharedOverride } from '../../src/docs/schema/index.ts';
import { publicItems, type Facts } from './resolve.ts';
import { readJsonFile } from './util.ts';
import { checkHtml, checkInlineMd } from './validate-content.ts';
import { validateComponent, type ValidateInput } from './validate.ts';

const facts = readJsonFile<Facts>('tools/docs/__golden__/accordion.extracted.json');

const baseInput: ValidateInput = {
  id: 'accordion',
  facts,
  override: null,
  shared: [],
  allIds: ['accordion', 'button', 'calendar', 'command'],
  scopedRuleCount: 5,
};

function rules(issues: { rule: string }[]): string[] {
  return issues.map(i => i.rule);
}

test('acceptance: override referencing a removed attribute fails', () => {
  const override: Override = {
    id: 'accordion',
    descriptions: { attributes: { 'removed-attr': 'Gone.' } },
  };
  const issues = validateComponent({ ...baseInput, override });
  const stale = issues.filter(i => i.rule === 'stale-key');
  assert.equal(stale.length, 1);
  assert.equal(stale[0].level, 'error');
  assert.ok(stale[0].message.includes('removed-attr'));
});

test('acceptance: public cssVar without description fails', () => {
  const issues = validateComponent(baseInput);
  const missing = issues.filter(
    i => i.rule === 'missing-description' && i.message.includes('--z-accordion-border'),
  );
  assert.ok(missing.length > 0);
  assert.equal(missing[0].level, 'error');
});

test('acceptance: public cssVar without scope fails', () => {
  const noScope: Facts = {
    ...facts,
    cssVars: [{ ...facts.cssVars[0], scope: '' }],
  };
  const issues = validateComponent({ ...baseInput, facts: noScope });
  const scope = issues.filter(i => i.rule === 'missing-scope');
  assert.equal(scope.length, 1);
  assert.equal(scope[0].level, 'error');
});

test('missing override file is an error', () => {
  const issues = validateComponent(baseInput);
  assert.ok(rules(issues).includes('missing-override'));
});

test('contributing base without _shared file is an error', () => {
  const issues = validateComponent(baseInput);
  const missingShared = issues.filter(i => i.rule === 'missing-shared');
  assert.deepEqual(missingShared.map(i => i.message.match(/"(\w+)"/)?.[1]).sort(), [
    'Base',
    'Controller',
  ]);
});

test('unknown related id is an error', () => {
  const override: Override = { id: 'accordion', descriptions: {}, related: ['nope'] };
  const issues = validateComponent({ ...baseInput, override });
  assert.ok(rules(issues).includes('unknown-related'));
});

test('description repeating the name is a warning', () => {
  const override: Override = {
    id: 'accordion',
    descriptions: { attributes: { multiple: 'Multiple.' } },
  };
  const issues = validateComponent({ ...baseInput, override });
  const warnings = issues.filter(i => i.rule === 'description-repeats-name');
  assert.equal(warnings.length, 1);
  assert.equal(warnings[0].level, 'warning');
});

test('attributeTokens on a non-string attribute is a warning', () => {
  const override: Override = {
    id: 'accordion',
    descriptions: {},
    attributeTokens: { duration: [{ token: 'fast', aliases: [], meaning: 'Fast.' }] },
  };
  const issues = validateComponent({ ...baseInput, override });
  assert.ok(rules(issues).includes('tokens-non-string'));
});

test('zero matching css rules is an error', () => {
  const issues = validateComponent({ ...baseInput, scopedRuleCount: 0 });
  assert.ok(rules(issues).includes('css-selectors-empty'));
});

test('full coverage via override + _shared produces zero errors', () => {
  const override: Override = { id: 'accordion', descriptions: {} };
  const sharedBase: SharedOverride = {
    base: 'Base',
    descriptions: {
      attributes: { cls: 'Class overrides per part.', stl: 'Inline style overrides per part.' },
    },
  };
  const sharedController: SharedOverride = {
    base: 'Controller',
    descriptions: {
      events: { mount: 'Fires when deferred template content mounts.' },
      dataHooks: { 'data-fn': 'Marks a deferred template element.' },
    },
  };

  for (const item of publicItems(facts)) {
    if (item.section === 'attributes' && (item.key === 'cls' || item.key === 'stl')) continue;
    if (item.section === 'events' && item.key === 'z-accordion:mount') continue;
    if (item.section === 'dataHooks' && item.key === 'data-fn') continue;
    (override.descriptions[item.section] ??= {})[item.key] = `Explains ${item.key} fully.`;
  }

  const issues = validateComponent({
    ...baseInput,
    override,
    shared: [sharedBase, sharedController],
  });
  const errors = issues.filter(i => i.level === 'error');
  assert.deepEqual(errors, []);
});

const calendarFacts = readJsonFile<Facts>('tools/docs/__golden__/calendar.extracted.json');
const commandFacts = readJsonFile<Facts>('tools/docs/__golden__/command.extracted.json');
const byTag = new Map<string, Facts>([
  ['z-accordion', facts],
  ['z-calendar', calendarFacts],
  ['z-cmd', commandFacts],
]);

function htmlIssues(html: string): string[] {
  return checkHtml(html, byTag, 'test').map(i => i.rule);
}

test('recipe html: a deliberately wrong cls key fails', () => {
  const rules = htmlIssues('<z-calendar cls="no-such-part: z-x"></z-calendar>');
  assert.ok(rules.includes('unknown-cls-key'));
});

test('recipe html: valid cls and stl keys pass', () => {
  assert.deepEqual(
    htmlIssues('<z-calendar cls="host-inner: z-cal; day-button: x" stl="header: color: red"></z-calendar>'),
    [],
  );
});

test('recipe html: stl on a cls-only part fails', () => {
  const rules = htmlIssues('<z-calendar stl="day-selected: color: red"></z-calendar>');
  assert.ok(rules.includes('unsupported-stl-key'));
});

test('recipe html: unknown tag and unknown attribute fail', () => {
  assert.ok(htmlIssues('<z-nope></z-nope>').includes('unknown-tag'));
  assert.ok(htmlIssues('<z-calendar jumpable2></z-calendar>').includes('unknown-attribute'));
});

test('recipe html: child contract rejects invented attributes and missing required ones', () => {
  const invented = htmlIssues(
    '<z-cmd><select data-fn="data-source" hidden><optgroup label="G"><option value="a" data-bogus="x">A</option></optgroup></select></z-cmd>',
  );
  assert.ok(invented.includes('unknown-child-attribute'));
  const missing = htmlIssues(
    '<z-cmd><select data-fn="data-source" hidden><optgroup><option value="a">A</option></optgroup></select></z-cmd>',
  );
  assert.ok(missing.includes('missing-child-attribute'));
});

test('recipe html: valid command markup passes', () => {
  const html = [
    '<button type="button" data-toggle="#cmd">Open</button>',
    '<z-cmd id="cmd" shortcut="mod+k">',
    '<select data-fn="data-source" hidden><optgroup label="G"><option value="a" data-kbd="G S">A</option></optgroup></select>',
    '<template data-fn="icons"><svg data-key="play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></template>',
    '</z-cmd>',
  ].join('\n');
  assert.deepEqual(htmlIssues(html), []);
});

test('recipe html: unresolved data-toggle target fails', () => {
  const rules = htmlIssues('<button data-toggle="#missing">Open</button><z-cmd id="other"></z-cmd>');
  assert.ok(rules.includes('unresolved-trigger'));
});

test('recipe html: unknown i18n key fails', () => {
  const rules = htmlIssues('<z-calendar i18n="no-such-key: text"></z-calendar>');
  assert.ok(rules.includes('unknown-i18n-key'));
});

test('inline md: headings, raw HTML, and JSX are rejected; kbd and code are allowed', () => {
  assert.ok(checkInlineMd('# Heading').length > 0);
  assert.ok(checkInlineMd('Use <div>x</div>').length > 0);
  assert.ok(checkInlineMd('Value {expr}').length > 0);
  assert.deepEqual(checkInlineMd('Press <kbd>Esc</kbd> or `mod+k`.'), []);
});
