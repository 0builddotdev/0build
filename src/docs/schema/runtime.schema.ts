import { z } from 'zod';

export const RuntimeBreakpointSchema = z.object({
  key: z.string(),
  minWidth: z.string(),
});

export const RuntimeApiItemSchema = z.object({
  name: z.string(),
  kind: z.enum(['config', 'method', 'helper']),
  signature: z.string(),
  description: z.string(),
});

export const RuntimePluginSchema = z.object({
  name: z.string(),
  file: z.string(),
  hooks: z.array(z.string()),
  configKeys: z.array(z.string()),
  events: z.array(z.string()),
  description: z.string(),
});

export const RuntimeHookSchema = z.object({
  name: z.string(),
  signature: z.string(),
  description: z.string(),
});

export const RuntimeRuleFieldSchema = z.object({
  name: z.string(),
  type: z.string(),
  required: z.boolean(),
  description: z.string(),
});

export const RuntimeEventSchema = z.object({
  name: z.string(),
  description: z.string(),
});

export const RuntimeRegistrySchema = z.object({
  $schema: z.string().optional(),
  schemaVersion: z.literal(1),
  breakpoints: z.array(RuntimeBreakpointSchema),
  pseudoClasses: z.array(z.string()),
  pseudoElements: z.array(z.string()),
  colors: z.array(z.string()),
  intensities: z.array(z.number().int()),
  layers: z.array(z.string()),
  api: z.array(RuntimeApiItemSchema),
  plugins: z.array(RuntimePluginSchema),
  pluginHooks: z.array(RuntimeHookSchema),
  ruleFields: z.array(RuntimeRuleFieldSchema),
  events: z.array(RuntimeEventSchema),
});

export const RuntimeOverrideSchema = z.object({
  api: z.record(z.string(), z.string()),
  plugins: z.record(z.string(), z.string()),
  pluginHooks: z.record(z.string(), z.string()),
  ruleFields: z.record(z.string(), z.string()),
  events: z.record(z.string(), z.string()),
});

export type RuntimeBreakpoint = z.infer<typeof RuntimeBreakpointSchema>;
export type RuntimeApiItem = z.infer<typeof RuntimeApiItemSchema>;
export type RuntimePlugin = z.infer<typeof RuntimePluginSchema>;
export type RuntimeHook = z.infer<typeof RuntimeHookSchema>;
export type RuntimeRuleField = z.infer<typeof RuntimeRuleFieldSchema>;
export type RuntimeEvent = z.infer<typeof RuntimeEventSchema>;
export type RuntimeRegistry = z.infer<typeof RuntimeRegistrySchema>;
export type RuntimeOverride = z.infer<typeof RuntimeOverrideSchema>;
