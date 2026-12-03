import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  CompiledReleaseSchema,
  ReleaseSchema,
  ReleasesIndexSchema,
} from './release.schema.ts';

const release = {
  $schema: '../../schema/release.v1.json',
  version: '0.8.8',
  date: '2026-12-03',
  title: 'Documentation Registry & External Templates',
  summary: 'Structured docs bundle and external template selection.',
  breaking: false,
  highlights: ['Added 48-component recipes and release notes.'],
  blocks: [
    { type: 'heading', level: 2, text: 'External templates' },
    { type: 'text', md: 'Pass `template="#id"` to load an external `<template>`.' },
    { type: 'code', file: 'drawer-template.html' },
  ],
};

test('release schema accepts valid authored release metadata and defaults', () => {
  const result = ReleaseSchema.safeParse(release);
  assert.ok(result.success, JSON.stringify(result.error?.issues));

  const withDefaults = ReleaseSchema.parse({
    version: '0.9.0-beta.1',
    date: '2026-12-10',
    title: 'Beta Release',
    summary: 'Preview release.',
    blocks: [],
  });
  assert.equal(withDefaults.breaking, false);
  assert.deepEqual(withDefaults.highlights, []);
});

test('release schema rejects invalid semver or non-ISO dates', () => {
  assert.ok(!ReleaseSchema.safeParse({ ...release, version: 'v0.8.8' }).success);
  assert.ok(!ReleaseSchema.safeParse({ ...release, date: '12/03/2026' }).success);
});

test('compiled release and releases index validate cleanly', () => {
  const compiled = CompiledReleaseSchema.parse({
    version: '0.8.8',
    date: '2026-12-03',
    title: release.title,
    summary: release.summary,
    breaking: false,
    highlights: release.highlights,
    blocks: [
      { type: 'heading', level: 2, text: 'External templates' },
      { type: 'code', lang: 'html', code: '<z-drawer template="#tpl"></z-drawer>' },
    ],
  });

  const index = ReleasesIndexSchema.parse({
    schemaVersion: 1,
    package: '0build',
    latest: '0.8.8',
    releases: [compiled],
  });
  assert.equal(index.latest, '0.8.8');
});
