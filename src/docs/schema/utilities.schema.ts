import { z } from 'zod';

export const UtilityDeclarationSchema = z.object({
  prop: z.string(),
  value: z.string(),
});

export const UtilityRuleSchema = z.object({
  selector: z.string(),
  kind: z.enum(['value-driven', 'constant']),
  layer: z.string(),
  declarations: z.array(UtilityDeclarationSchema),
  variables: z.array(z.string()),
  scaled: z.boolean(),
  dark: z.boolean(),
  opacity: z.boolean(),
});

export const UtilityGroupSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string(),
  sources: z.array(z.string()),
  responsive: z.boolean(),
  notes: z.array(z.string()),
  rules: z.array(UtilityRuleSchema),
});

export const UtilityCategorySchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number().int(),
  summary: z.string(),
  groups: z.array(UtilityGroupSchema),
});

export const UtilitiesRegistrySchema = z.object({
  $schema: z.string().optional(),
  schemaVersion: z.literal(1),
  categories: z.array(UtilityCategorySchema),
});

export const UtilitiesCategoryEntrySchema = z.object({
  id: z.string(),
  title: z.string(),
  order: z.number().int(),
  summary: z.string(),
  utilities: z.array(z.string()),
  notes: z.record(z.string(), z.array(z.string())).optional(),
});

export const UtilitiesCategoryMapSchema = z.object({
  categories: z.array(UtilitiesCategoryEntrySchema),
});

export type UtilityDeclaration = z.infer<typeof UtilityDeclarationSchema>;
export type UtilityRule = z.infer<typeof UtilityRuleSchema>;
export type UtilityGroup = z.infer<typeof UtilityGroupSchema>;
export type UtilityCategory = z.infer<typeof UtilityCategorySchema>;
export type UtilitiesRegistry = z.infer<typeof UtilitiesRegistrySchema>;
export type UtilitiesCategoryEntry = z.infer<typeof UtilitiesCategoryEntrySchema>;
export type UtilitiesCategoryMap = z.infer<typeof UtilitiesCategoryMapSchema>;
