import assert from 'node:assert/strict';
import { test } from 'node:test';

import { BlockSchema, CompiledBlockSchema, RecipeSchema } from './recipe.schema.ts';

// §4.13 recipe.json
const recipe = {
  $schema: '../../../schema/recipe.v1.json',
  id: '02-jumpable',
  component: 'calendar',
  title: 'Jumpable Month & Year',
  description:
    'Enables direct month select and 4-digit year input instead of arrow-only stepping.',
  order: 2,
  preview: {
    mode: 'inline',
    resizable: false,
    minHeight: 320,
    layout: 'center',
    playground: true,
  },
  blocks: [
    {
      type: 'text',
      md: 'Add `jumpable` to replace the arrow buttons with a month dropdown and year input.',
    },
    { type: 'code', file: 'code.html' },
    {
      type: 'note',
      variant: 'tip',
      md: 'Combine with `starts-with="1"` for Monday-first calendars.',
    },
  ],
};

test('§4.13 recipe', () => {
  const result = RecipeSchema.safeParse(recipe);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('every block type validates', () => {
  const blocks = [
    { type: 'text', md: 'Paragraph with `code` and <kbd>Esc</kbd>.' },
    { type: 'heading', level: 2, text: 'Section title' },
    { type: 'note', variant: 'warning', md: 'Careful.' },
    { type: 'code', file: 'code.html', preview: 'preview.html' },
    { type: 'snippet', file: 'snippet-events.js' },
    { type: 'table', columns: ['Syntax', 'Meaning'], rows: [['`cls="part: a b"`', 'Add classes.']] },
    { type: 'list', ordered: false, items: ['One', 'Two'] },
  ];
  for (const block of blocks) {
    const result = BlockSchema.safeParse(block);
    assert.ok(result.success, JSON.stringify(result.error?.issues));
  }

  const compiled = CompiledBlockSchema.safeParse({
    type: 'code',
    lang: 'html',
    code: '<div>Hi</div>',
    preview: '<div class="wrapper"><div>Hi</div></div>',
  });
  assert.ok(compiled.success, JSON.stringify(compiled.error?.issues));
});

test('code block file defaults to code.html', () => {
  const block = BlockSchema.parse({ type: 'code' });
  assert.ok(block.type === 'code');
  assert.equal(block.file, 'code.html');
});

test('preview defaults: inline, not resizable, playground on', () => {
  const parsed = RecipeSchema.parse({ ...recipe, preview: {} });
  assert.deepEqual(parsed.preview, {
    mode: 'inline',
    resizable: false,
    playground: true,
  });
});

test('recipe rejects unknown block type', () => {
  const bad = { ...recipe, blocks: [{ type: 'jsx', md: 'nope' }] };
  assert.ok(!RecipeSchema.safeParse(bad).success);
});

test('note rejects unknown variant', () => {
  assert.ok(!BlockSchema.safeParse({ type: 'note', variant: 'danger', md: 'x' }).success);
});

test('snippet requires a file', () => {
  assert.ok(!BlockSchema.safeParse({ type: 'snippet' }).success);
});
