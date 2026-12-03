import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  GuideSchema,
  GuidesIndexSchema,
  PublicRecordSchema,
  RecipeSchema,
  ReleaseSchema,
  ReleasesIndexSchema,
  RuntimeRegistrySchema,
  UtilitiesRegistrySchema,
  type Block,
  type CompiledBlock,
  type CompiledGuide,
  type CompiledRecipe,
  type CompiledRelease,
  type ComponentRecord,
  type GuidesIndex,
  type Manifest,
  type RegistryIndex,
  type ReleasesIndex,
  type RuntimeRegistry,
  type UtilitiesRegistry,
} from '../../src/docs/schema/index.ts';
import {
  buildAssetsManifest,
  renderBoilerplate,
  renderBoilerplateMinimal,
} from './assets.ts';
import { components } from './components.ts';
import {
  renderComponentMarkdown,
  renderGuideMarkdown,
  renderLlmsBundle,
  renderLlmsIndex,
  renderReleaseMarkdown,
  renderReleasesCompactMarkdown,
  renderReleasesFullMarkdown,
  renderShardMarkdown,
  stripDocsOnly,
  SHARD_SECTIONS,
} from './render-markdown.ts';
import {
  RUNTIME_SHARDS,
  renderRuntimeCompactMarkdown,
  renderRuntimeFullMarkdown,
  renderRuntimeShardMarkdown,
} from './render-runtime-markdown.ts';
import {
  renderUtilitiesCompactMarkdown,
  renderUtilitiesFullMarkdown,
  renderUtilityCategoryMarkdown,
} from './render-utilities-markdown.ts';
import {
  docsDir,
  isDeprecatedComponent,
  loadDocsConfig,
  parseDocsCli,
  readJsonFile,
  registryDir,
  repoRoot,
  writeJsonFile,
  writeTextFile,
  type DocsConfig,
} from './util.ts';

// Normalize CRLF so a Windows autocrlf checkout builds byte-identical files and hashes.
export function normalizeEol(text: string): string {
  return text.replace(/\r\n/g, '\n');
}

export function hashBundleFile(path: string): string {
  return createHash('sha256').update(normalizeEol(readFileSync(path, 'utf8'))).digest('hex');
}

function langOf(file: string): string {
  const map: Record<string, string> = {
    '.html': 'html',
    '.js': 'js',
    '.ts': 'ts',
    '.json': 'json',
    '.css': 'css',
  };

  return map[extname(file)] ?? 'text';
}

function compileBlocks(
  blocks: Block[],
  read: (file: string) => string,
): CompiledBlock[] {
  return blocks.map(block => {
    if (block.type === 'code') {
      const rawCode = normalizeEol(read(block.file));
      const code = stripDocsOnly(rawCode);

      if (!block.preview) {
        return {
          type: 'code',
          lang: langOf(block.file),
          code,
        };
      }

      const rawPreview = normalizeEol(read(block.preview));
      const preview = rawPreview.includes('<!-- @code -->')
        ? rawPreview.replace('<!-- @code -->', rawCode.trimEnd())
        : rawPreview;

      return {
        type: 'code',
        lang: langOf(block.file),
        code,
        preview,
      };
    }

    if (block.type === 'snippet') {
      return {
        type: 'snippet',
        lang: langOf(block.file),
        code: stripDocsOnly(normalizeEol(read(block.file))),
      };
    }

    return block as CompiledBlock;
  });
}

export function compileRecipes(componentId: string): CompiledRecipe[] {
  const dir = join(repoRoot, docsDir, 'recipes', componentId);

  if (!existsSync(dir)) return [];
  const folders = readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(join(dir, d.name, 'recipe.json')))
    .map(d => d.name)
    .sort();
  const recipes: CompiledRecipe[] = [];

  for (const folder of folders) {
    const recipeDir = join(dir, folder);
    const parsed = RecipeSchema.parse(readJsonFile<unknown>(`${docsDir}/recipes/${componentId}/${folder}/recipe.json`));

    recipes.push({
      id: parsed.id,
      title: parsed.title,
      description: parsed.description,
      order: parsed.order,
      blocks: compileBlocks(parsed.blocks, file => readFileSync(join(recipeDir, file), 'utf8')),
    });
  }

  return recipes.sort((a, b) => a.order - b.order);
}

export function compileGuides(): CompiledGuide[] {
  const dir = join(repoRoot, docsDir, 'guides');

  if (!existsSync(dir)) return [];
  const files = readdirSync(dir).filter(f => f.endsWith('.json')).sort();
  const guides: CompiledGuide[] = [];

  for (const file of files) {
    const parsed = GuideSchema.parse(readJsonFile<unknown>(`${docsDir}/guides/${file}`));

    guides.push({
      id: parsed.id,
      title: parsed.title,
      order: parsed.order,
      summary: parsed.summary,
      blocks: compileBlocks(parsed.blocks, name => readFileSync(join(dir, name), 'utf8')),
    });
  }

  return guides.sort((a, b) => a.order - b.order);
}

function compareSemverDesc(a: string, b: string): number {
  const parse = (v: string) => {
    const [core, pre] = v.split('-');
    const [maj, min, pat] = core.split('.').map(Number);

    return { maj, min, pat, pre: pre ?? '' };
  };
  const pa = parse(a);
  const pb = parse(b);

  if (pb.maj !== pa.maj) return pb.maj - pa.maj;
  if (pb.min !== pa.min) return pb.min - pa.min;
  if (pb.pat !== pa.pat) return pb.pat - pa.pat;
  if (pa.pre === pb.pre) return 0;
  if (!pa.pre) return -1;
  if (!pb.pre) return 1;

  return pb.pre.localeCompare(pa.pre);
}

export function compileReleases(): CompiledRelease[] {
  const dir = join(repoRoot, docsDir, 'releases');

  if (!existsSync(dir)) return [];
  const folders = readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(join(dir, d.name, 'release.json')))
    .map(d => d.name)
    .sort();
  const releases: CompiledRelease[] = [];

  for (const folder of folders) {
    const releaseDir = join(dir, folder);
    const parsed = ReleaseSchema.parse(readJsonFile<unknown>(`${docsDir}/releases/${folder}/release.json`));

    releases.push({
      version: parsed.version,
      date: parsed.date,
      title: parsed.title,
      summary: parsed.summary,
      breaking: parsed.breaking,
      highlights: parsed.highlights,
      blocks: compileBlocks(parsed.blocks, file => readFileSync(join(releaseDir, file), 'utf8')),
    });
  }

  return releases.sort((a, b) => compareSemverDesc(a.version, b.version));
}

function gitMeta(): { commit: string; dirty: boolean; commitDate: string } {
  const run = (cmd: string) => execSync(cmd, { cwd: repoRoot, encoding: 'utf8' }).trim();

  return {
    commit: run('git rev-parse HEAD'),
    dirty: run('git status --porcelain').length > 0,
    commitDate: run('git show -s --format=%cI HEAD'),
  };
}

function walkFiles(dir: string, base: string = dir): string[] {
  const out: string[] = [];

  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const abs = join(dir, entry.name);

    if (entry.isDirectory()) out.push(...walkFiles(abs, base));
    else out.push(abs.slice(base.length + 1).replace(/\\/g, '/'));
  }

  return out;
}

export function buildBundle(
  config: DocsConfig = loadDocsConfig(),
  options: { quiet?: boolean } = {},
): void {
  const pkg = readJsonFile<{ name: string; version: string }>('package.json');
  const kitDir = join(repoRoot, registryDir);
  const deprecatedComponents = components.filter(c => isDeprecatedComponent(c.id));
  const publishedComponents = components.filter(c => !isDeprecatedComponent(c.id));

  for (const c of deprecatedComponents) {
    rmSync(join(kitDir, 'data/components', `${c.id}.json`), { force: true });
  }

  const records: ComponentRecord[] = publishedComponents
    .map(c => {
      const p = `${registryDir}/data/components/${c.id}.json`;

      if (!existsSync(join(repoRoot, p))) {
        throw new Error(`${p} missing — run npm run docs:registry first`);
      }

      return readJsonFile<ComponentRecord>(p);
    })
    .filter(r => r.status !== 'deprecated');

  const utilitiesPath = `${registryDir}/data/utilities.json`;
  const runtimePath = `${registryDir}/data/runtime.json`;
  if (!existsSync(join(repoRoot, utilitiesPath))) {
    throw new Error(`${utilitiesPath} missing — run npm run docs:extract first`);
  }
  if (!existsSync(join(repoRoot, runtimePath))) {
    throw new Error(`${runtimePath} missing — run npm run docs:extract first`);
  }

  const utilitiesRaw = readJsonFile<UtilitiesRegistry>(utilitiesPath);
  const utilities: UtilitiesRegistry = UtilitiesRegistrySchema.parse({
    ...utilitiesRaw,
    $schema: `${config.siteUrl}/schema/utilities.v1.json`,
  });
  const runtimeRaw = readJsonFile<RuntimeRegistry>(runtimePath);
  const runtime: RuntimeRegistry = RuntimeRegistrySchema.parse({
    ...runtimeRaw,
    $schema: `${config.siteUrl}/schema/runtime.v1.json`,
  });

  const recipesById = new Map(publishedComponents.map(c => [c.id, compileRecipes(c.id)]));
  const guides = compileGuides();
  const compiledReleases = compileReleases();
  const releasesIndex: ReleasesIndex = ReleasesIndexSchema.parse({
    $schema: `${config.siteUrl}/schema/releases.v1.json`,
    schemaVersion: 1,
    package: pkg.name,
    latest: compiledReleases[0]?.version ?? pkg.version,
    releases: compiledReleases,
  });
  const guidesIndex: GuidesIndex = GuidesIndexSchema.parse({
    $schema: `${config.siteUrl}/schema/guides.v1.json`,
    schemaVersion: 1,
    package: pkg.name,
    guides,
  });
  const recordsById = new Map(records.map(r => [r.id, r]));
  const git = gitMeta();

  rmSync(join(kitDir, 'public'), { recursive: true, force: true });
  rmSync(join(kitDir, 'data/recipes'), { recursive: true, force: true });
  rmSync(join(kitDir, 'data/guides'), { recursive: true, force: true });
  rmSync(join(kitDir, 'data/releases'), { recursive: true, force: true });

  for (const c of publishedComponents) {
    const srcDir = join(repoRoot, docsDir, 'recipes', c.id);

    if (!existsSync(srcDir)) continue;

    for (const folder of readdirSync(srcDir, { withFileTypes: true }).filter(d => d.isDirectory())) {
      const from = join(srcDir, folder.name);
      const to = join(kitDir, 'data/recipes', c.id, folder.name);

      mkdirSync(to, { recursive: true });

      for (const file of readdirSync(from).sort()) {
        writeFileSync(join(to, file), normalizeEol(readFileSync(join(from, file), 'utf8')));
      }
    }
  }
  const guidesSrc = join(repoRoot, docsDir, 'guides');

  mkdirSync(join(kitDir, 'data/guides'), { recursive: true });

  for (const entry of readdirSync(guidesSrc, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const to = join(kitDir, 'data/guides', entry.name);

    if (entry.isDirectory()) {
      mkdirSync(to, { recursive: true });

      for (const file of readdirSync(join(guidesSrc, entry.name)).sort()) {
        writeFileSync(
          join(to, file),
          normalizeEol(readFileSync(join(guidesSrc, entry.name, file), 'utf8')),
        );
      }
    } else {
      writeFileSync(to, normalizeEol(readFileSync(join(guidesSrc, entry.name), 'utf8')));
    }
  }

  const releasesSrc = join(repoRoot, docsDir, 'releases');

  if (existsSync(releasesSrc)) {
    for (const folder of readdirSync(releasesSrc, { withFileTypes: true }).filter(d => d.isDirectory())) {
      const from = join(releasesSrc, folder.name);
      const to = join(kitDir, 'data/releases', folder.name);

      mkdirSync(to, { recursive: true });

      for (const file of readdirSync(from).sort()) {
        writeFileSync(join(to, file), normalizeEol(readFileSync(join(from, file), 'utf8')));
      }
    }
  }
  writeJsonFile(`${registryDir}/data/releases.json`, releasesIndex);

  const iconMap = new Map<string, Set<string>>();

  for (const r of records) {
    for (const icon of r.icons) {
      const set = iconMap.get(icon.key) ?? new Set<string>();

      set.add(r.id);
      iconMap.set(icon.key, set);
    }
  }
  const index: RegistryIndex = {
    schemaVersion: 1,
    package: pkg.name,
    version: pkg.version,
    generatedAt: git.commitDate,
    components: records.map(r => ({
      id: r.id,
      title: r.title,
      tag: r.tag,
      kind: r.kind,
      category: r.category,
      ...(r.status ? { status: r.status } : {}),
      ...(r.statusNote ? { statusNote: r.statusNote } : {}),
      summary: r.summary,
      path: `${config.componentsPath}/${r.id}`,
    })),
    icons: [...iconMap.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, usedBy]) => ({ key, usedBy: [...usedBy].sort() })),
    cssVars: records.flatMap(r => r.cssVars.map(v => ({ name: v.name, component: r.id, scope: v.scope }))),
  };

  writeJsonFile(`${registryDir}/data/registry.json`, index);
  writeJsonFile(`${registryDir}/public/registry/index.json`, index);

  for (const r of records) {
    const publicRecord = PublicRecordSchema.parse({ ...r, recipes: recipesById.get(r.id) ?? [] });

    writeJsonFile(`${registryDir}/public/registry/${r.id}.json`, publicRecord);

    const input = { record: r, recipes: recipesById.get(r.id) ?? [], guides, config, recordsById };

    writeTextFile(`${registryDir}/public/docs/components/${r.id}.md`, renderComponentMarkdown(input, 'full'));
    writeTextFile(`${registryDir}/public/docs/components/${r.id}.compact.md`, renderComponentMarkdown(input, 'compact'));

    for (const shard of SHARD_SECTIONS) {
      const empty =
        shard === 'css-vars'
          ? r.cssVars.length === 0
          : shard === 'css-classes'
            ? r.cssClasses.length === 0
            : r.accessibility.aria.length === 0;

      if (!empty) {
        writeTextFile(`${registryDir}/public/docs/components/${r.id}/${shard}.md`, renderShardMarkdown(r, shard, config));
      }
    }
  }

  writeJsonFile(`${registryDir}/public/registry/guides.json`, guidesIndex);

  for (const g of guides) {
    writeTextFile(`${registryDir}/public/docs/guides/${g.id}.md`, renderGuideMarkdown(g));
    writeJsonFile(`${registryDir}/public/registry/guides/${g.id}.json`, g);
  }

  writeJsonFile(`${registryDir}/public/registry/releases.json`, releasesIndex);

  for (const rel of compiledReleases) {
    writeJsonFile(`${registryDir}/public/registry/releases/${rel.version}.json`, rel);
    writeTextFile(`${registryDir}/public/docs/releases/${rel.version}.md`, renderReleaseMarkdown(rel, config));
  }

  const releasesFull = renderReleasesFullMarkdown(releasesIndex);

  writeTextFile(`${registryDir}/public/docs/releases.md`, releasesFull);
  writeTextFile(`${registryDir}/public/docs/releases.compact.md`, renderReleasesCompactMarkdown(releasesIndex, config));
  writeTextFile(`${registryDir}/public/llms-releases.txt`, releasesFull);

  // Utilities structured JSON + compact + category shards + full
  writeJsonFile(`${registryDir}/public/registry/utilities.json`, utilities);
  for (const cat of utilities.categories) {
    writeJsonFile(`${registryDir}/public/registry/utilities/${cat.id}.json`, cat);
    writeTextFile(
      `${registryDir}/public/docs/utilities/${cat.id}.md`,
      renderUtilityCategoryMarkdown(cat, config),
    );
  }
  const utilitiesFull = renderUtilitiesFullMarkdown(utilities, config);
  writeTextFile(`${registryDir}/public/docs/utilities.md`, utilitiesFull);
  writeTextFile(
    `${registryDir}/public/docs/utilities.compact.md`,
    renderUtilitiesCompactMarkdown(utilities, config),
  );
  writeTextFile(`${registryDir}/public/llms-utilities.txt`, utilitiesFull);

  // Runtime structured JSON + compact + topic shards + full
  writeJsonFile(`${registryDir}/public/registry/runtime.json`, runtime);
  for (const shard of RUNTIME_SHARDS) {
    writeTextFile(
      `${registryDir}/public/docs/runtime/${shard}.md`,
      renderRuntimeShardMarkdown(runtime, shard, config),
    );
  }
  const runtimeFull = renderRuntimeFullMarkdown(runtime, config);
  writeTextFile(`${registryDir}/public/docs/runtime.md`, runtimeFull);
  writeTextFile(
    `${registryDir}/public/docs/runtime.compact.md`,
    renderRuntimeCompactMarkdown(runtime, config),
  );
  writeTextFile(`${registryDir}/public/llms-runtime.txt`, runtimeFull);

  // Starter boilerplates & assets manifest (derived from package.json + config/base.js)
  const assets = buildAssetsManifest(config);
  writeJsonFile(`${registryDir}/data/assets.json`, assets);
  writeJsonFile(`${registryDir}/public/registry/assets.json`, assets);
  writeTextFile(`${registryDir}/public/boilerplate.txt`, renderBoilerplate(assets));
  writeTextFile(`${registryDir}/public/boilerplate-minimal.txt`, renderBoilerplateMinimal(assets));

  writeTextFile(
    `${registryDir}/public/llms.txt`,
    renderLlmsIndex(config, records, guides, pkg.name, utilities, runtime, assets, releasesIndex),
  );
  writeTextFile(`${registryDir}/public/llms-full.txt`, renderLlmsBundle(config, records, recipesById, guides));

  for (const [file, kind] of [
    ['llms-css.txt', 'css'],
    ['llms-controllers.txt', 'controller'],
    ['llms-hwc.txt', 'hwc'],
  ] as const) {
    writeTextFile(`${registryDir}/public/${file}`, renderLlmsBundle(config, records, recipesById, guides, kind));
  }

  const vscode = {
    version: 1.1,
    tags: records
      .filter(r => r.tag)
      .map(r => ({
        name: r.tag,
        description: r.summary,
        attributes: r.attributes.map(a => ({
          name: a.name,
          description: a.description,
          ...(a.values ? { values: a.values.map(v => ({ name: v })) } : {}),
        })),
      })),
  };

  writeJsonFile(`${registryDir}/public/vscode.html-data.json`, vscode);

  const files: Record<string, string> = {};

  for (const sub of ['data', 'public']) {
    const dir = join(kitDir, sub);

    for (const rel of walkFiles(dir)) {
      files[`${sub}/${rel}`] = hashBundleFile(join(dir, rel));
    }
  }
  const manifest: Manifest = {
    package: pkg.name,
    version: pkg.version,
    commit: git.commit,
    dirty: git.dirty,
    builtAt: new Date().toISOString(),
    validated: false,
    files,
  };

  writeJsonFile(`${registryDir}/manifest.json`, manifest);

  if (!options.quiet) {
    console.log(
      `bundle: ${records.length} components, ${utilities.categories.length} utility categories, ${runtime.plugins.length} runtime plugins, ${[...recipesById.values()].flat().length} recipes, ${guides.length} guides, ${compiledReleases.length} releases, ${Object.keys(files).length} hashed files`,
    );
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  buildBundle(loadDocsConfig(), { quiet: cli.quiet });
}