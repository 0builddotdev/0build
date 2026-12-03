import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..');

export const docsDir = 'src/docs';
export const registryDir = 'registry/kit';

export interface DocsConfig {
  siteUrl: string;
  playgroundUrl: string;
  componentsPath: string;
  guidesPath: string;
  releasesPath: string;
  utilitiesPath: string;
  runtimePath: string;
}

export interface ParsedDocsCli {
  ids: string[];
  quiet: boolean;
  updateGoldens: boolean;
  siteUrl?: string;
  playgroundUrl?: string;
}

export function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

export function parseDocsCli(argv: string[] = process.argv.slice(2)): ParsedDocsCli {
  const ids: string[] = [];
  let quiet = false;
  let updateGoldens = false;
  let siteUrl: string | undefined;
  let playgroundUrl: string | undefined;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') continue;
    if (arg === '--quiet' || arg === '-q') {
      quiet = true;
    } else if (arg === '--update-goldens') {
      updateGoldens = true;
    } else if (arg === '--site-url' && i + 1 < argv.length) {
      siteUrl = argv[++i];
    } else if (arg.startsWith('--site-url=')) {
      siteUrl = arg.slice('--site-url='.length);
    } else if (arg === '--playground-url' && i + 1 < argv.length) {
      playgroundUrl = argv[++i];
    } else if (arg.startsWith('--playground-url=')) {
      playgroundUrl = arg.slice('--playground-url='.length);
    } else if (!arg.startsWith('-')) {
      ids.push(arg);
    }
  }

  return { ids, quiet, updateGoldens, siteUrl, playgroundUrl };
}

export function loadDocsConfig(argv: string[] = process.argv.slice(2)): DocsConfig {
  const raw = readJsonFile<Partial<DocsConfig>>(`${docsDir}/docs.config.json`);
  const cli = parseDocsCli(argv);

  const siteUrl = stripTrailingSlash(
    cli.siteUrl ?? process.env.DOCS_SITE_URL ?? raw.siteUrl ?? 'https://next.0build.dev',
  );
  const playgroundUrl = stripTrailingSlash(
    cli.playgroundUrl ?? process.env.DOCS_PLAYGROUND_URL ?? raw.playgroundUrl ?? 'https://play.0build.dev',
  );

  return {
    siteUrl,
    playgroundUrl,
    componentsPath: raw.componentsPath ?? '/docs/components',
    guidesPath: raw.guidesPath ?? '/docs/guides',
    releasesPath: raw.releasesPath ?? '/docs/releases',
    utilitiesPath: raw.utilitiesPath ?? '/docs/utilities',
    runtimePath: raw.runtimePath ?? '/docs/runtime',
  };
}

export function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortKeys);
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      out[key] = sortKeys((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

export function writeJsonFile(relPath: string, data: unknown): void {
  const abs = join(repoRoot, relPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, JSON.stringify(sortKeys(data), null, 2) + '\n');
}

export function writeTextFile(relPath: string, text: string): void {
  const abs = join(repoRoot, relPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

export function readJsonFile<T>(relPath: string): T {
  return JSON.parse(readFileSync(join(repoRoot, relPath), 'utf8')) as T;
}

export function isDeprecatedComponent(id: string): boolean {
  const relPath = `${docsDir}/overrides/${id}.json`;

  if (!existsSync(join(repoRoot, relPath))) {
    return false;
  }

  const override = readJsonFile<{ status?: string }>(relPath);

  return override.status === 'deprecated';
}
