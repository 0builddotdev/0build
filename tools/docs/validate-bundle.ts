import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { ManifestSchema } from '../../src/docs/schema/index.ts';
import { hashBundleFile } from './build-bundle.ts';
import type { DocsConfig } from './render-markdown.ts';
import { loadDocsConfig, registryDir, repoRoot, readJsonFile } from './util.ts';
import type { Issue } from './validate.ts';

export function bundleCandidates(url: string, config: DocsConfig): string[] | null {
  if (!url.startsWith(config.siteUrl + '/')) return null;
  const p = url.slice(config.siteUrl.length);

  return [`public${p}`, `public${p}.md`];
}

function walkMd(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);

    if (entry.isDirectory()) out.push(...walkMd(abs));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.txt')) out.push(abs);
  }

  return out;
}

export function validateBundle(): Issue[] {
  const issues: Issue[] = [];
  const add = (component: string, rule: string, message: string) =>
    issues.push({ level: 'error', component, rule, message });

  const config = loadDocsConfig();
  const kitDir = join(repoRoot, registryDir);
  const llmsPath = join(kitDir, 'public/llms.txt');

  if (!existsSync(llmsPath)) {
    add('bundle', 'not-built', 'registry/kit/public/llms.txt missing — run npm run docs:build');

    return issues;
  }

  const linkSources = [
    llmsPath,
    ...walkMd(join(kitDir, 'public/docs/components')).filter(f => f.endsWith('.compact.md')),
    ...[
      join(kitDir, 'public/docs/utilities.compact.md'),
      join(kitDir, 'public/docs/runtime.compact.md'),
      join(kitDir, 'public/docs/releases.compact.md'),
    ].filter(f => existsSync(f)),
    ...walkMd(join(kitDir, 'public/docs/utilities')),
    ...walkMd(join(kitDir, 'public/docs/runtime')),
    ...walkMd(join(kitDir, 'public/docs/releases')),
  ];

  for (const file of linkSources) {
    const text = readFileSync(file, 'utf8');
    const label = file.slice(kitDir.length + 1).replace(/\\/g, '/');

    for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
      const url = m[1];
      const candidates = bundleCandidates(url, config);

      if (candidates === null) {
        add('bundle', 'external-link', `${label}: link "${url}" is outside the bundle siteUrl`);
        continue;
      }

      if (!candidates.some(c => existsSync(join(kitDir, c)))) {
        add('bundle', 'unresolved-link', `${label}: link "${url}" resolves to no bundle file`);
      }
    }
  }

  for (const file of walkMd(join(kitDir, 'public'))) {
    const text = readFileSync(file, 'utf8');
    const label = file.slice(kitDir.length + 1).replace(/\\/g, '/');

    if (/<[^>]*\bdata-docs-only\b[^>]*>/.test(text)) {
      add('bundle', 'docs-only-leak', `${label} contains data-docs-only markup`);
    }

    if (text.includes('<!-- @code -->')) {
      add('bundle', 'preview-leak', `${label} contains preview wrapper content`);
    }
  }

  const manifestPath = join(kitDir, 'manifest.json');

  if (!existsSync(manifestPath)) {
    add('bundle', 'no-manifest', 'registry/kit/manifest.json missing — run npm run docs:build');

    return issues;
  }
  const raw = readJsonFile<unknown>(`${registryDir}/manifest.json`);
  const parsed = ManifestSchema.safeParse(raw);

  if (!parsed.success) {
    add('bundle', 'manifest-schema', JSON.stringify(parsed.error.issues));

    return issues;
  }
  const manifest = parsed.data;
  const hashed = new Set(Object.keys(manifest.files));

  for (const [rel, hash] of Object.entries(manifest.files)) {
    const abs = join(kitDir, rel);

    if (!existsSync(abs)) {
      add('bundle', 'manifest-missing-file', `manifest lists missing file "${rel}"`);
      continue;
    }
    const actual = hashBundleFile(abs);

    if (actual !== hash) {
      add('bundle', 'manifest-hash-mismatch', `"${rel}" content does not match its manifest hash`);
    }
  }

  for (const sub of ['data', 'public']) {
    const dir = join(kitDir, sub);

    if (!existsSync(dir)) continue;
    const walk = (d: string): void => {
      for (const entry of readdirSync(d, { withFileTypes: true })) {
        const abs = join(d, entry.name);

        if (entry.isDirectory()) walk(abs);
        else {
          const rel = abs.slice(kitDir.length + 1).replace(/\\/g, '/');

          if (!hashed.has(rel)) add('bundle', 'unhashed-file', `"${rel}" is not covered by the manifest`);
        }
      }
    };

    walk(dir);
  }

  return issues;
}