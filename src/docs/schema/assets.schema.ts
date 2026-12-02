import { z } from 'zod';

import { StatusSchema } from './component.schema.ts';

export const CssAssetSchema = z.object({
  key: z.string(),
  path: z.string(),
  required: z.boolean(),
  pairPack: z.string().optional(),
  comment: z.string().optional(),
});

export const JsAssetSchema = z.object({
  key: z.string(),
  path: z.string(),
  tier: z.enum(['root', 'essentials', 'runtime', 'pack']),
  required: z.boolean(),
  status: StatusSchema.optional(),
  statusNote: z.string().optional(),
  components: z.array(z.string()).optional(),
  provides: z.string().optional(),
  needsFromEssentials: z.string().optional(),
  comment: z.string().optional(),
});

export const AssetsManifestSchema = z.object({
  $schema: z.string().optional(),
  schemaVersion: z.literal(1),
  version: z.string(),
  cdnBase: z.string().url(),
  css: z.array(CssAssetSchema),
  js: z.object({
    head: z.array(JsAssetSchema),
    body: z.array(JsAssetSchema),
  }),
});

export const BundleCssMetaSchema = z.object({
  key: z.string(),
  path: z.string(),
  required: z.boolean(),
  pairPack: z.string().optional(),
  comment: z.string(),
});

export const BundleJsMetaSchema = z.object({
  status: StatusSchema.optional(),
  statusNote: z.string().optional(),
  components: z.array(z.string()).optional(),
  provides: z.string(),
  needsFromEssentials: z.string(),
  comment: z.string(),
});

export const BundleMetadataMapSchema = z.object({
  css: z.array(BundleCssMetaSchema),
  js: z.record(z.string(), BundleJsMetaSchema),
});

export type CssAsset = z.infer<typeof CssAssetSchema>;
export type JsAsset = z.infer<typeof JsAssetSchema>;
export type AssetsManifest = z.infer<typeof AssetsManifestSchema>;
export type BundleMetadataMap = z.infer<typeof BundleMetadataMapSchema>;
