import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Override } from '../../src/docs/schema/index.ts';
import { components } from './components.ts';
import { publicItems, type Facts } from './resolve.ts';
import { todoForComponent } from './todo.ts';
import { readJsonFile } from './util.ts';

const facts = readJsonFile<Facts>('tools/docs/__golden__/accordion.extracted.json');
const emptyOverride: Override = { id: 'accordion', descriptions: {} };

test('acceptance: empty override lists every public item', () => {
  const todo = todoForComponent('accordion', facts, emptyOverride, []);
  const listed = new Set(
    Object.entries(todo.missing).flatMap(([section, keys]) =>
      (keys ?? []).map(k => `${section}:${k}`),
    ),
  );
  for (const item of publicItems(facts)) {
    assert.ok(listed.has(`${item.section}:${item.key}`), `missing ${item.section}:${item.key}`);
  }
  assert.equal(listed.size, publicItems(facts).length);
});

test('described items drop off the to-do list', () => {
  const override: Override = {
    id: 'accordion',
    descriptions: { attributes: { multiple: 'Allows several panels open at once.' } },
  };
  const todo = todoForComponent('accordion', facts, override, []);
  assert.ok(!todo.missing.attributes?.includes('multiple'));
  assert.ok(todo.missing.attributes?.includes('duration'));
});

test('stale override keys are listed', () => {
  const override: Override = {
    id: 'accordion',
    descriptions: { attributes: { ghost: 'No longer exists.' } },
  };
  const todo = todoForComponent('accordion', facts, override, []);
  assert.deepEqual(todo.stale, [{ section: 'attributes', key: 'ghost' }]);
});

test('shared descriptions satisfy inherited items', () => {
  const todo = todoForComponent('accordion', facts, emptyOverride, [
    {
      base: 'Base',
      descriptions: { attributes: { cls: 'Classes.', stl: 'Styles.' } },
    },
  ]);
  assert.ok(!todo.missing.attributes?.includes('cls'));
  assert.ok(!todo.missing.attributes?.includes('stl'));
});

test('command: shortcut is flagged as needing tokens', () => {
  const command = components.find(c => c.id === 'command');
  assert.ok(command);
  const commandFacts = readJsonFile<Facts>('tools/docs/__golden__/command.extracted.json');
  const todo = todoForComponent('command', commandFacts, null, [], command);
  assert.ok(todo.needsTokens.includes('shortcut'));
});
