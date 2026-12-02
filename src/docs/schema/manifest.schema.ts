import { z } from 'zod';

import { KindSchema, StatusSchema } from './component.schema.ts';

export const RegistryComponentSchema = z.object({
  id: z.string(),
  title: z.string(),
  tag: z.string().nullable(),
  kind: KindSchema,
  category: z.string(),
  status: StatusSchema.optional(),
  statusNote: z.string().optional(),
  summary: z.string(),
  path: z.string(),
});

export const RegistryIndexSchema = z.object({
  schemaVersion: z.literal(1),
  package: z.string(),
  version: z.string(),
  generatedAt: z.string(),
  components: z.array(RegistryComponentSchema),
  icons: z.array(
    z.object({
      key: z.string(),
      usedBy: z.array(z.string()),
    }),
  ),
  cssVars: z.array(
    z.object({
      name: z.string(),
      component: z.string(),
      scope: z.string(),
    }),
  ),
});

export const ManifestSchema = z.object({
  package: z.string(),
  version: z.string(),
  commit: z.string(),
  dirty: z.boolean(),
  builtAt: z.string(),
  validated: z.boolean(),
  files: z.record(z.string(), z.string().regex(/^[0-9a-f]{64}$/)),
});

export type RegistryComponent = z.infer<typeof RegistryComponentSchema>;
export type RegistryIndex = z.infer<typeof RegistryIndexSchema>;
export type Manifest = z.infer<typeof ManifestSchema>;
