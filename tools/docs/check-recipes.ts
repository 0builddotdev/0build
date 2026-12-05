/**
 * Mechanical lint for docs recipes (src/docs/recipes/<component>/<recipe>/).
 *
 * Errors (exit 1):
 *   - duplicate-example: two code blocks in one recipe whose HTML is the same
 *     after normalization (whitespace collapsed; values of identifier
 *     attributes such as name/id/for/aria-labelledby replaced). Catches
 *     copy-paste examples that only differ by a radio group name or id.
 *   - duplicate-file: the same file referenced by more than one code block.
 *   - missing-file / orphan-file: recipe.json and the folder disagree.
 *   - untitled-example: a recipe with 2+ code blocks where an example is not
 *     preceded by its own heading block (text/note blocks may sit between).
 *     Readers can't tell examples apart otherwise.
 *
 * Warnings (printed only):
 *   - cross-recipe-duplicate: the same normalized example in two recipes.
 *
 * Usage: tsx tools/docs/check-recipes.ts [--strict]   (--strict: warnings fail too)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';

import { docsDir, repoRoot } from './util.ts';

type Block = { type: string; file?: string; preview?: string; text?: string };
type Recipe = { id: string; blocks: Block[] };
type Issue = { level: 'error' | 'warn'; rule: string; where: string; detail: string };

const IDENT_ATTRS = [
  'name',
  'id',
  'for',
  'form',
  'list',
  'aria-labelledby',
  'aria-describedby',
  'aria-controls',
  'aria-owns',
  'aria-activedescendant',
  'aria-errormessage',
  'aria-details',
];
const IDENT_RE = new RegExp(`\\b(${IDENT_ATTRS.join('|')})\\s*=\\s*("[^"]*"|'[^']*'|[^\\s>]+)`, 'gi');

export function normalizeExample(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(IDENT_RE, '$1=_')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}

function listDirs(dir: string): string[] {
  return readdirSync(dir)
    .filter(name => statSync(join(dir, name)).isDirectory())
    .sort();
}

export function checkRecipes(recipesRoot = join(repoRoot, docsDir, 'recipes')): Issue[] {
  const issues: Issue[] = [];
  const seenAcross = new Map<string, string>();

  for (const component of listDirs(recipesRoot)) {
    for (const recipeDir of listDirs(join(recipesRoot, component))) {
      const dir = join(recipesRoot, component, recipeDir);
      const where = relative(repoRoot, dir).replaceAll('\\', '/');
      const jsonPath = join(dir, 'recipe.json');
      if (!existsSync(jsonPath)) continue;
      const recipe = JSON.parse(readFileSync(jsonPath, 'utf8')) as Recipe;

      const codeIdx = recipe.blocks.flatMap((b, i) => (b.type === 'code' ? [i] : []));
      const referenced = new Set<string>();
      const byContent = new Map<string, string>();

      for (const i of codeIdx) {
        const file = recipe.blocks[i].file ?? 'code.html';
        if (referenced.has(file)) {
          issues.push({ level: 'error', rule: 'duplicate-file', where, detail: `${file} is referenced twice` });
          continue;
        }
        referenced.add(file);

        const path = join(dir, file);
        if (!existsSync(path)) {
          issues.push({ level: 'error', rule: 'missing-file', where, detail: `${file} does not exist` });
          continue;
        }

        const key = normalizeExample(readFileSync(path, 'utf8'));
        const dup = byContent.get(key);
        if (dup) {
          issues.push({ level: 'error', rule: 'duplicate-example', where, detail: `${file} duplicates ${dup}` });
        } else {
          byContent.set(key, file);
        }

        const across = seenAcross.get(key);
        if (across && !across.startsWith(`${where}/`)) {
          issues.push({
            level: 'warn',
            rule: 'cross-recipe-duplicate',
            where,
            detail: `${file} duplicates ${across}`,
          });
        } else if (!across) {
          seenAcross.set(key, `${where}/${file}`);
        }

        // Walk back over prose (text/note) to the nearest structural block.
        let j = i - 1;
        while (j >= 0 && (recipe.blocks[j].type === 'text' || recipe.blocks[j].type === 'note')) j--;
        if (codeIdx.length > 1 && recipe.blocks[j]?.type !== 'heading') {
          issues.push({
            level: 'error',
            rule: 'untitled-example',
            where,
            detail: `${file} has no heading block before it`,
          });
        }
      }

      const allRefs = new Set(referenced);
      for (const b of recipe.blocks) {
        if (b.type === 'snippet' && b.file) allRefs.add(b.file);
        if (b.type === 'code' && b.preview) allRefs.add(b.preview);
      }
      for (const f of readdirSync(dir)) {
        if (f.endsWith('.html') && !allRefs.has(f)) {
          issues.push({ level: 'error', rule: 'orphan-file', where, detail: `${f} is not referenced by recipe.json` });
        }
      }
    }
  }
  return issues;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const strict = process.argv.includes('--strict');
  const issues = checkRecipes();
  for (const i of issues) {
    console.log(`${i.level === 'error' ? 'ERROR' : 'warn '} [${i.rule}] ${i.where}: ${i.detail}`);
  }
  const errors = issues.filter(i => i.level === 'error' || strict).length;
  console.log(`\n${issues.length} issue(s), ${errors} failing.`);
  process.exit(errors > 0 ? 1 : 0);
}
