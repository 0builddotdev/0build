import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { z } from 'zod';

import {
  AssetsManifestSchema,
  ComponentRecordSchema,
  GuideSchema,
  GuidesIndexSchema,
  ManifestSchema,
  OverrideSchema,
  PublicRecordSchema,
  RecipeSchema,
  RegistryIndexSchema,
  ReleaseSchema,
  ReleasesIndexSchema,
  RuntimeRegistrySchema,
  SharedOverrideSchema,
  UtilitiesRegistrySchema,
} from '../../src/docs/schema/index.ts';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '../../src/docs/schema');

const schemas = {
  'component.v1.json': ComponentRecordSchema,
  'override.v1.json': OverrideSchema,
  'shared-override.v1.json': SharedOverrideSchema,
  'recipe.v1.json': RecipeSchema,
  'guide.v1.json': GuideSchema,
  'guides.v1.json': GuidesIndexSchema,
  'release.v1.json': ReleaseSchema,
  'releases.v1.json': ReleasesIndexSchema,
  'registry.v1.json': RegistryIndexSchema,
  'manifest.v1.json': ManifestSchema,
  'public-record.v1.json': PublicRecordSchema,
  'assets.v1.json': AssetsManifestSchema,
  'utilities.v1.json': UtilitiesRegistrySchema,
  'runtime.v1.json': RuntimeRegistrySchema,
} as const;

mkdirSync(outDir, { recursive: true });

for (const [file, schema] of Object.entries(schemas)) {
  const jsonSchema = z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' });
  writeFileSync(join(outDir, file), JSON.stringify(jsonSchema, null, 2) + '\n');
  console.log(`src/docs/schema/${file}`);
}
