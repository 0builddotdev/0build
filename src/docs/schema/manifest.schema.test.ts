import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PublicRecordSchema } from './component.schema.ts';
import { ManifestSchema, RegistryIndexSchema } from './manifest.schema.ts';

// §4.15 registry index
const registry = {
  schemaVersion: 1,
  package: '0build',
  version: '0.8.0',
  generatedAt: '2026-11-29T00:00:00.000Z',
  components: [
    {
      id: 'calendar',
      title: 'Calendar',
      tag: 'z-calendar',
      kind: 'hwc',
      category: 'inputs',
      summary: 'Accessible date grid with keyboard navigation.',
      path: 'components/calendar.json',
    },
  ],
  icons: [{ key: 'chevron-left', usedBy: ['calendar', 'datepicker'] }],
  cssVars: [{ name: '--z-cal-cell-size', component: 'calendar', scope: '.z-cal' }],
};

// §2.2 manifest
const manifest = {
  package: '0build',
  version: '0.8.0',
  commit: '6e7410b',
  dirty: false,
  builtAt: '2026-11-29T00:00:00.000Z',
  validated: true,
  files: {
    'data/registry.json': 'a'.repeat(64),
    'public/docs/components/calendar.md': 'b'.repeat(64),
  },
};

// §4.16 public record: compiled record + recipes with inlined code
const publicRecord = {
  schemaVersion: 1,
  id: 'calendar',
  title: 'Calendar',
  category: 'inputs',
  kind: 'hwc',
  tag: 'z-calendar',
  summary: 'Accessible date grid with keyboard navigation.',
  inherits: ['BaseCalendarMixin', 'InputMixin', 'Hwc'],
  sources: {
    ts: 'src/js/hwc/calendar.ts',
    css: ['src/css/components/datepicker.css'],
    cssSelectors: ['.z-cal', '.z-cal-*'],
  },
  attributes: [],
  parts: { defaultClsTarget: 'host-inner', defaultStlTarget: 'host-inner', items: [] },
  i18n: [],
  icons: [],
  events: [],
  methods: [],
  dataHooks: [],
  children: [],
  cssClasses: [],
  cssVars: [],
  keyboard: [],
  accessibility: { aria: [], notes: [] },
  notes: [],
  related: [],
  recipes: [
    {
      id: '02-jumpable',
      title: 'Jumpable Month & Year',
      description: 'Enables direct month select and 4-digit year input.',
      order: 2,
      blocks: [
        { type: 'text', md: 'Add `jumpable` to replace the arrow buttons.' },
        {
          type: 'code',
          lang: 'html',
          code: '<z-calendar jumpable value="2026-11-29" starts-with="1"></z-calendar>',
        },
      ],
    },
  ],
};

test('§4.15 registry index', () => {
  const result = RegistryIndexSchema.safeParse(registry);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('§2.2 manifest', () => {
  assert.ok(ManifestSchema.safeParse(manifest).success);
});

test('§4.16 public record with compiled recipes', () => {
  const result = PublicRecordSchema.safeParse(publicRecord);
  assert.ok(result.success, JSON.stringify(result.error?.issues));
});

test('manifest rejects non-sha256 file hashes', () => {
  const bad = { ...manifest, files: { 'data/registry.json': 'not-a-hash' } };
  assert.ok(!ManifestSchema.safeParse(bad).success);
});

test('registry rejects unknown kind', () => {
  const bad = {
    ...registry,
    components: [{ ...registry.components[0], kind: 'widget' }],
  };
  assert.ok(!RegistryIndexSchema.safeParse(bad).success);
});

test('compiled recipe code blocks carry lang+code, not file', () => {
  const bad = {
    ...publicRecord,
    recipes: [
      {
        ...publicRecord.recipes[0],
        blocks: [{ type: 'code', file: 'code.html' }],
      },
    ],
  };
  assert.ok(!PublicRecordSchema.safeParse(bad).success);
});
