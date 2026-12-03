import { z } from 'zod';

export const TextBlockSchema = z.object({
  type: z.literal('text'),
  md: z.string(),
});

export const HeadingBlockSchema = z.object({
  type: z.literal('heading'),
  level: z.union([z.literal(2), z.literal(3)]).default(2),
  text: z.string(),
});

export const NoteBlockSchema = z.object({
  type: z.literal('note'),
  variant: z.enum(['note', 'tip', 'warning']),
  md: z.string(),
});

export const CodeBlockSchema = z.object({
  type: z.literal('code'),
  file: z.string().default('code.html'),
  preview: z.string().optional(),
});

export const SnippetBlockSchema = z.object({
  type: z.literal('snippet'),
  file: z.string(),
});

export const TableBlockSchema = z.object({
  type: z.literal('table'),
  columns: z.array(z.string()),
  rows: z.array(z.array(z.string())),
});

export const ListBlockSchema = z.object({
  type: z.literal('list'),
  ordered: z.boolean(),
  items: z.array(z.string()),
});

export const BlockSchema = z.discriminatedUnion('type', [
  TextBlockSchema,
  HeadingBlockSchema,
  NoteBlockSchema,
  CodeBlockSchema,
  SnippetBlockSchema,
  TableBlockSchema,
  ListBlockSchema,
]);

export const PreviewSchema = z.object({
  mode: z.enum(['inline', 'iframe']).default('inline'),
  resizable: z.boolean().default(false),
  minHeight: z.number().optional(),
  layout: z.string().optional(),
  playground: z.boolean().default(true),
});

export const RecipeSchema = z.object({
  $schema: z.string().optional(),
  id: z.string(),
  component: z.string(),
  title: z.string(),
  description: z.string(),
  order: z.number().int(),
  preview: PreviewSchema.optional(),
  blocks: z.array(BlockSchema),
});

export const CompiledCodeBlockSchema = z.object({
  type: z.literal('code'),
  lang: z.string(),
  code: z.string(),
  preview: z.string().optional(),
});

export const CompiledSnippetBlockSchema = z.object({
  type: z.literal('snippet'),
  lang: z.string(),
  code: z.string(),
});

export const CompiledBlockSchema = z.discriminatedUnion('type', [
  TextBlockSchema,
  HeadingBlockSchema,
  NoteBlockSchema,
  CompiledCodeBlockSchema,
  CompiledSnippetBlockSchema,
  TableBlockSchema,
  ListBlockSchema,
]);

export type TextBlock = z.infer<typeof TextBlockSchema>;
export type HeadingBlock = z.infer<typeof HeadingBlockSchema>;
export type NoteBlock = z.infer<typeof NoteBlockSchema>;
export type CodeBlock = z.infer<typeof CodeBlockSchema>;
export type SnippetBlock = z.infer<typeof SnippetBlockSchema>;
export type TableBlock = z.infer<typeof TableBlockSchema>;
export type ListBlock = z.infer<typeof ListBlockSchema>;
export type Block = z.infer<typeof BlockSchema>;
export type Preview = z.infer<typeof PreviewSchema>;
export type Recipe = z.infer<typeof RecipeSchema>;
export type CompiledCodeBlock = z.infer<typeof CompiledCodeBlockSchema>;
export type CompiledSnippetBlock = z.infer<typeof CompiledSnippetBlockSchema>;
export type CompiledBlock = z.infer<typeof CompiledBlockSchema>;
