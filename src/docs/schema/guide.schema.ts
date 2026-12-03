import { z } from 'zod';

import { BlockSchema, CompiledBlockSchema } from './recipe.schema.ts';

export const GuideSchema = z.object({
  $schema: z.string().optional(),
  id: z.string(),
  title: z.string(),
  order: z.number().int(),
  summary: z.string(),
  blocks: z.array(BlockSchema),
});

export const CompiledGuideSchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number().int(),
  summary: z.string(),
  blocks: z.array(CompiledBlockSchema),
});

export const GuidesIndexSchema = z.object({
  $schema: z.string().optional(),
  schemaVersion: z.literal(1),
  package: z.string(),
  guides: z.array(CompiledGuideSchema),
});

export type Guide = z.infer<typeof GuideSchema>;
export type CompiledGuide = z.infer<typeof CompiledGuideSchema>;
export type GuidesIndex = z.infer<typeof GuidesIndexSchema>;
