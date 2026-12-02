import { z } from 'zod';

import { CompiledBlockSchema } from './recipe.schema.ts';

export const KindSchema = z.enum(['css', 'controller', 'hwc']);

export const StatusSchema = z.enum(['stable', 'experimental', 'deprecated']);

export const SingletonSourceSchema = z.object({
  file: z.string(),
  scope: z.string(),
  api: z.string().optional(),
});

export const SourcesSchema = z.object({
  ts: z.string().nullable(),
  css: z.array(z.string()),
  cssSelectors: z.array(z.string()),
  singleton: SingletonSourceSchema.optional(),
});

export const AttributeTokenSchema = z.object({
  token: z.string(),
  aliases: z.array(z.string()),
  meaning: z.string(),
});

export const AttributeSchema = z.object({
  name: z.string(),
  property: z.string(),
  type: z.string(),
  values: z.array(z.string()).nullable(),
  tokens: z.array(AttributeTokenSchema).nullable(),
  default: z.string().nullable(),
  reflect: z.boolean(),
  from: z.string().nullable(),
  description: z.string(),
});

export const PartItemSchema = z.object({
  key: z.string(),
  defaultCls: z.string(),
  supportsCls: z.boolean(),
  supportsStl: z.boolean(),
  foundIn: z.array(z.enum(['$cls', 'render'])),
  description: z.string(),
});

export const PartsSchema = z.object({
  defaultClsTarget: z.string().nullable(),
  defaultStlTarget: z.string().nullable(),
  items: z.array(PartItemSchema),
});

export const I18nKeySchema = z.object({
  key: z.string(),
  default: z.string(),
  placeholders: z.array(z.string()),
  usedIn: z.array(z.string()),
  description: z.string(),
});

export const IconKeySchema = z.object({
  key: z.string(),
  usedIn: z.array(z.string()),
  builtin: z.boolean(),
  configuredBy: z.string().nullable(),
  description: z.string(),
});

export const EventDetailFieldSchema = z.object({
  name: z.string(),
  type: z.string(),
  description: z.string().optional(),
});

export const EventDetailSchema = z.object({
  type: z.string(),
  fields: z.array(EventDetailFieldSchema),
});

export const EventSchema = z.object({
  name: z.string(),
  cancelable: z.boolean(),
  bubbles: z.boolean(),
  detail: EventDetailSchema.nullable(),
  from: z.string().optional(),
  description: z.string(),
});

export const MethodParamSchema = z.object({
  name: z.string(),
  type: z.string(),
  optional: z.boolean(),
  default: z.string().nullable(),
});

export const MethodSchema = z.object({
  name: z.string(),
  params: z.array(MethodParamSchema),
  returns: z.string(),
  static: z.boolean(),
  from: z.string().optional(),
  description: z.string(),
});

export const DataHookSchema = z.object({
  attribute: z.string(),
  values: z.array(z.string()),
  appliesTo: z.enum(['host', 'descendant', 'child-option', 'external-trigger', 'document']),
  selector: z.string().optional(),
  role: z.enum(['trigger', 'marker', 'read-only', 'config']),
  from: z.string().optional(),
  description: z.string(),
});

export const ChildAttributeSchema = z.object({
  name: z.string(),
  required: z.boolean(),
  values: z.array(z.string()).optional(),
  type: z.string().optional(),
  description: z.string(),
});

export type ChildElement = {
  element: string;
  repeatable?: boolean;
  required?: boolean;
  description: string;
  attributes?: z.infer<typeof ChildAttributeSchema>[];
  children?: ChildElement[];
};

export const ChildElementSchema: z.ZodType<ChildElement> = z.object({
  element: z.string(),
  repeatable: z.boolean().optional(),
  required: z.boolean().optional(),
  description: z.string(),
  attributes: z.array(ChildAttributeSchema).optional(),
  children: z.array(z.lazy(() => ChildElementSchema)).optional(),
});

export const ChildContentSchema = z.object({
  id: z.string(),
  selector: z.string(),
  element: z.string(),
  required: z.boolean(),
  description: z.string(),
  attributes: z.array(ChildAttributeSchema).optional(),
  children: z.array(ChildElementSchema).optional(),
});

export const CssClassRoleSchema = z.enum(['root', 'element', 'modifier', 'state', 'utility']);

export const CssClassSchema = z.object({
  class: z.string(),
  role: CssClassRoleSchema,
  appliesTo: z.string(),
  description: z.string(),
});

export const CssVarSchema = z.object({
  name: z.string(),
  default: z.string(),
  scope: z.string(),
  kind: z.enum(['base', 'hook']),
  syntax: z.string(),
  affects: z.array(z.string()),
  description: z.string(),
  file: z.string(),
});

export const KeyboardEntrySchema = z.object({
  keys: z.array(z.string()),
  action: z.string(),
  when: z.string().optional(),
});

export const AriaAttributeSchema = z.object({
  name: z.string(),
  value: z.string(),
});

export const AriaPartSchema = z.object({
  part: z.string(),
  attributes: z.array(AriaAttributeSchema),
  description: z.string(),
});

export const AccessibilitySchema = z.object({
  aria: z.array(AriaPartSchema),
  notes: z.array(z.string()),
});

export const ComponentRecordSchema = z.object({
  $schema: z.string().optional(),
  schemaVersion: z.literal(1),
  id: z.string(),
  title: z.string(),
  category: z.string(),
  status: StatusSchema.optional(),
  statusNote: z.string().optional(),
  kind: KindSchema,
  tag: z.string().nullable(),
  summary: z.string(),
  inherits: z.array(z.string()),
  sources: SourcesSchema,
  attributes: z.array(AttributeSchema),
  parts: PartsSchema,
  i18n: z.array(I18nKeySchema),
  icons: z.array(IconKeySchema),
  events: z.array(EventSchema),
  methods: z.array(MethodSchema),
  dataHooks: z.array(DataHookSchema),
  children: z.array(ChildContentSchema),
  cssClasses: z.array(CssClassSchema),
  cssVars: z.array(CssVarSchema),
  keyboard: z.array(KeyboardEntrySchema),
  accessibility: AccessibilitySchema,
  notes: z.array(z.string()),
  related: z.array(z.string()),
});

export const CompiledRecipeSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  order: z.number().int(),
  blocks: z.array(CompiledBlockSchema),
});

export const PublicRecordSchema = ComponentRecordSchema.extend({
  recipes: z.array(CompiledRecipeSchema),
});

export type Kind = z.infer<typeof KindSchema>;
export type StabilityStatus = z.infer<typeof StatusSchema>;
export type SingletonSource = z.infer<typeof SingletonSourceSchema>;
export type Sources = z.infer<typeof SourcesSchema>;
export type AttributeToken = z.infer<typeof AttributeTokenSchema>;
export type Attribute = z.infer<typeof AttributeSchema>;
export type PartItem = z.infer<typeof PartItemSchema>;
export type Parts = z.infer<typeof PartsSchema>;
export type I18nKey = z.infer<typeof I18nKeySchema>;
export type IconKey = z.infer<typeof IconKeySchema>;
export type EventDetailField = z.infer<typeof EventDetailFieldSchema>;
export type EventDetail = z.infer<typeof EventDetailSchema>;
export type ComponentEvent = z.infer<typeof EventSchema>;
export type MethodParam = z.infer<typeof MethodParamSchema>;
export type Method = z.infer<typeof MethodSchema>;
export type DataHook = z.infer<typeof DataHookSchema>;
export type ChildAttribute = z.infer<typeof ChildAttributeSchema>;
export type ChildContent = z.infer<typeof ChildContentSchema>;
export type CssClassRole = z.infer<typeof CssClassRoleSchema>;
export type CssClass = z.infer<typeof CssClassSchema>;
export type CssVar = z.infer<typeof CssVarSchema>;
export type KeyboardEntry = z.infer<typeof KeyboardEntrySchema>;
export type AriaAttribute = z.infer<typeof AriaAttributeSchema>;
export type AriaPart = z.infer<typeof AriaPartSchema>;
export type Accessibility = z.infer<typeof AccessibilitySchema>;
export type ComponentRecord = z.infer<typeof ComponentRecordSchema>;
export type CompiledRecipe = z.infer<typeof CompiledRecipeSchema>;
export type PublicRecord = z.infer<typeof PublicRecordSchema>;
