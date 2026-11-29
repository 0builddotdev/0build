import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GuideSchema } from './guide.schema.ts';

// §4.14 styling guide
const guide = {
  id: 'styling',
  title: 'Styling with cls and stl',
  order: 3,
  summary: 'How the cls and stl attributes target internal parts.',
  blocks: [
    { type: 'text', md: 'Every `hwc` exposes named parts you can target with `cls` and `stl`.' },
    { type: 'code', file: 'styling/01-cls.html' },
    {
      type: 'table',
      columns: ['Syntax', 'Meaning'],
      rows: [['`cls="part: a b"`', 'Add classes `a b` to `part`.']],
    },
  ],
};

test('§4.14 guide', () => {
  const result = GuideSchema.safeParse(guide);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('guide requires summary and blocks', () => {
  const { summary: _summary, ...noSummary } = guide;
  assert.ok(!GuideSchema.safeParse(noSummary).success);
  const { blocks: _blocks, ...noBlocks } = guide;
  assert.ok(!GuideSchema.safeParse(noBlocks).success);
});
