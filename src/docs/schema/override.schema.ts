import { z } from 'zod';

import {
  AttributeTokenSchema,
  CssClassRoleSchema,
  KeyboardEntrySchema,
  SourcesSchema,
  StatusSchema,
} from './component.schema.ts';

const descriptionMap = z.record(z.string(), z.string()).optional();

export const DescriptionsSchema = z.object({
  attributes: descriptionMap,
  parts: descriptionMap,
  i18n: descriptionMap,
  icons: descriptionMap,
  events: descriptionMap,
  methods: descriptionMap,
  dataHooks: descriptionMap,
  children: descriptionMap,
  aria: descriptionMap,
  cssClasses: descriptionMap,
  cssVars: descriptionMap,
});

export const OverrideSchema = z.object({
  $schema: z.string().optional(),
  id: z.string(),
  title: z.string().optional(),
  category: z.string().optional(),
  status: StatusSchema.optional(),
  statusNote: z.string().optional(),
  summary: z.string().optional(),
  sources: SourcesSchema.optional(),
  descriptions: DescriptionsSchema,
  roleOverrides: z
    .object({
      cssClasses: z.record(z.string(), CssClassRoleSchema).optional(),
    })
    .optional(),
  syntaxOverrides: z
    .object({
      cssVars: z.record(z.string(), z.string()).optional(),
    })
    .optional(),
  attributeTokens: z.record(z.string(), z.array(AttributeTokenSchema)).optional(),
  keyboard: z.array(KeyboardEntrySchema).optional(),
  notes: z.array(z.string()).optional(),
  related: z.array(z.string()).optional(),
  accessibilityNotes: z.array(z.string()).optional(),
});

export const SharedOverrideSchema = z.object({
  $schema: z.string().optional(),
  base: z.string(),
  descriptions: DescriptionsSchema,
});

export type Descriptions = z.infer<typeof DescriptionsSchema>;
export type Override = z.infer<typeof OverrideSchema>;
export type SharedOverride = z.infer<typeof SharedOverrideSchema>;
