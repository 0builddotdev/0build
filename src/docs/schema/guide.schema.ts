import { z } from 'zod';

import { BlockSchema } from './recipe.schema.ts';

export const GuideSchema = z.object({
  $schema: z.string().optional(),
  id: z.string(),
  title: z.string(),
  order: z.number().int(),
  summary: z.string(),
  blocks: z.array(BlockSchema),
});

export type Guide = z.infer<typeof GuideSchema>;
