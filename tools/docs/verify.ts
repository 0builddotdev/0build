import { exec } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'vite';

import { RecipeSchema } from '../../src/docs/schema/index.ts';
import { normalizeEol } from './build-bundle.ts';
import { components } from './components.ts';
import { docsDir, isDeprecatedComponent, readJsonFile, repoRoot, writeJsonFile } from './util.ts';
import { validateContent } from './validate-content.ts';

export interface VerifyDemo {
  file: string;
  html: string;
}

export interface VerifyRecipe {
  component: string;
  id: string;
  title: string;
  description: string;
  order: number;
  demos: VerifyDemo[];
}

export interface VerifyPayload {
  assets: { css: string[]; scripts: string[] };
  recipes: VerifyRecipe[];
}

const reportPath = 'tools/docs/verify/report.json';

export function collectRecipes(): VerifyRecipe[] {
  const recipes: VerifyRecipe[] = [];

  for (const c of components) {
    if (isDeprecatedComponent(c.id)) {
      continue;
    }

    const dir = join(repoRoot, docsDir, 'recipes', c.id);

    if (!existsSync(dir)) continue;
    const folders = readdirSync(dir, { withFileTypes: true })
      .filter(d => d.isDirectory() && existsSync(join(dir, d.name, 'recipe.json')))
      .map(d => d.name)
      .sort();

    for (const folder of folders) {
      const recipeDir = join(dir, folder);
      const recipe = RecipeSchema.parse(
        readJsonFile<unknown>(`${docsDir}/recipes/${c.id}/${folder}/recipe.json`),
      );
      const demos: VerifyDemo[] = [];

      for (const block of recipe.blocks) {
        if (block.type !== 'code') continue;
        demos.push({
          file: block.file,
          html: normalizeEol(readFileSync(join(recipeDir, block.file), 'utf8')),
        });
      }

      recipes.push({
        component: c.id,
        id: recipe.id,
        title: recipe.title,
        description: recipe.description,
        order: recipe.order,
        demos,
      });
    }
  }

  return recipes;
}

// Mirror index.html so the harness always loads the same CSS and dist IIFE packs.
export function indexAssets(): { css: string[]; scripts: string[] } {
  const html = readFileSync(join(repoRoot, 'index.html'), 'utf8');

  return {
    css: [...html.matchAll(/href="\.\/(src\/css\/[^"]+)"/g)].map(m => m[1]),
    scripts: [...html.matchAll(/src="\.\/(dist\/js\/[^"]+)"/g)].map(m => m[1]),
  };
}

async function main(): Promise<void> {
  const issues = validateContent();

  for (const issue of issues) {
    console.log(`${issue.level.toUpperCase()} [${issue.component}] ${issue.rule}: ${issue.message}`);
  }
  const errors = issues.filter(i => i.level === 'error').length;

  if (errors > 0) {
    console.log(`\n${errors} static error(s) — fix authored content before verifying.`);
    process.exitCode = 1;

    return;
  }

  const assets = indexAssets();
  const missing = [...assets.css, ...assets.scripts].filter(p => !existsSync(join(repoRoot, p)));

  if (missing.length > 0) {
    console.error(`Missing assets: ${missing.join(', ')} — run npm run build first.`);
    process.exitCode = 1;

    return;
  }

  const payload: VerifyPayload = { assets, recipes: collectRecipes() };
  const server = await createServer({
    root: repoRoot,
    plugins: [
      {
        name: 'docs-verify',
        configureServer(s) {
          s.middlewares.use('/__docs-verify/recipes', (_req, res) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(payload));
          });
          s.middlewares.use('/__docs-verify/report', (req, res) => {
            res.setHeader('Content-Type', 'application/json');

            if (req.method === 'POST') {
              let body = '';

              req.on('data', chunk => {
                body += chunk;
              });
              req.on('end', () => {
                try {
                  writeJsonFile(reportPath, JSON.parse(body));
                  console.log(`report saved: ${reportPath}`);
                  res.end('{"ok":true}');
                } catch (err) {
                  res.statusCode = 400;
                  res.end(JSON.stringify({ ok: false, error: String(err) }));
                }
              });

              return;
            }

            const abs = join(repoRoot, reportPath);

            res.end(existsSync(abs) ? readFileSync(abs, 'utf8') : 'null');
          });
        },
      },
    ],
  });

  await server.listen();
  const base = server.resolvedUrls?.local[0] ?? 'http://localhost:5173/';
  const url = `${base}tools/docs/verify/index.html`;
  const demos = payload.recipes.reduce((n, r) => n + r.demos.length, 0);

  console.log(`\nRecipe harness: ${url}`);
  console.log(`${payload.recipes.length} recipes, ${demos} demos. Ctrl+C to stop.`);

  if (!process.argv.includes('--no-open')) {
    const open =
      process.platform === 'win32'
        ? `start "" "${url}"`
        : process.platform === 'darwin'
          ? `open "${url}"`
          : `xdg-open "${url}"`;

    exec(open);
  }

  for (const sig of ['SIGINT', 'SIGTERM'] as const) {
    process.on(sig, () => {
      void server.close().then(() => process.exit(0));
    });
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) void main();
