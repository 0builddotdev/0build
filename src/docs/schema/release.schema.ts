import { z } from 'zod';

import { BlockSchema, CompiledBlockSchema } from './recipe.schema.ts';

const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[\w.]+)?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const ReleaseSchema = z.object({
  $schema: z.string().optional(),
  version: z.string().regex(SEMVER_RE, 'Expected semver version such as 0.8.8'),
  date: z.string().regex(DATE_RE, 'Expected ISO date YYYY-MM-DD'),
  title: z.string().min(1),
  summary: z.string().min(1),
  breaking: z.boolean().default(false),
  highlights: z.array(z.string()).default([]),
  blocks: z.array(BlockSchema),
});

export const CompiledReleaseSchema = z.object({
  version: z.string(),
  date: z.string(),
  title: z.string(),
  summary: z.string(),
  breaking: z.boolean(),
  highlights: z.array(z.string()),
  blocks: z.array(CompiledBlockSchema),
});

export const ReleasesIndexSchema = z.object({
  $schema: z.string().optional(),
  schemaVersion: z.literal(1),
  package: z.string(),
  latest: z.string(),
  releases: z.array(CompiledReleaseSchema),
});

export type Release = z.infer<typeof ReleaseSchema>;
export type CompiledRelease = z.infer<typeof CompiledReleaseSchema>;
export type ReleasesIndex = z.infer<typeof ReleasesIndexSchema>;
