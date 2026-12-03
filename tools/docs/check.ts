import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { ReleasesIndexSchema } from '../../src/docs/schema/index.ts';
import {
  buildAssetsManifest,
  renderBoilerplate,
  renderBoilerplateMinimal,
} from './assets.ts';
import { compileReleases } from './build-bundle.ts';
import { buildRecord } from './build-registry.ts';
import { components } from './components.ts';
import { extractCssFacts } from './extract-css.ts';
import { extractRuntime } from './extract-runtime.ts';
import { cssOnlyFacts, extractTsFacts, singletonFacts } from './extract-ts.ts';
import { extractUtilities } from './extract-utilities.ts';
import {
  loadDocsConfig,
  parseDocsCli,
  readJsonFile,
  registryDir,
  repoRoot,
  sortKeys,
} from './util.ts';
import { validateAll } from './validate.ts';

function matchesCommitted(relPath: string, fresh: unknown): boolean {
  if (!existsSync(join(repoRoot, relPath))) return false;
  const committed = JSON.stringify(sortKeys(readJsonFile<unknown>(relPath)));
  const expected = JSON.stringify(sortKeys(fresh));
  return committed === expected;
}

function checkDocs(): void {
  const started = performance.now();
  const cli = parseDocsCli();
  const config = loadDocsConfig();
  const drifted: string[] = [];

  for (const source of components) {
    const ts = source.ts
      ? extractTsFacts(source)
      : source.singleton
        ? singletonFacts(source)
        : cssOnlyFacts(source);
    const clsDefaults = ts.parts.items.map(item => item.defaultCls).filter(Boolean);
    const css = extractCssFacts(source, ts.tag, clsDefaults);
    const facts = { ...ts, ...css };

    const extractedPath = `${registryDir}/extracted/${source.id}.json`;
    if (!matchesCommitted(extractedPath, facts)) drifted.push(extractedPath);

    const record = buildRecord(source.id, facts, config);
    const dataPath = `${registryDir}/data/components/${source.id}.json`;

    if (record.status === 'deprecated') {
      if (existsSync(join(repoRoot, dataPath))) {
        drifted.push(dataPath);
      }
    } else if (!matchesCommitted(dataPath, record)) {
      drifted.push(dataPath);
    }
  }

  const utilities = extractUtilities(config);
  if (!matchesCommitted(`${registryDir}/extracted/utilities.json`, utilities)) {
    drifted.push(`${registryDir}/extracted/utilities.json`);
  }
  if (!matchesCommitted(`${registryDir}/data/utilities.json`, utilities)) {
    drifted.push(`${registryDir}/data/utilities.json`);
  }

  const runtime = extractRuntime(config);
  if (!matchesCommitted(`${registryDir}/extracted/runtime.json`, runtime)) {
    drifted.push(`${registryDir}/extracted/runtime.json`);
  }
  if (!matchesCommitted(`${registryDir}/data/runtime.json`, runtime)) {
    drifted.push(`${registryDir}/data/runtime.json`);
  }

  const pkg = readJsonFile<{ name: string; version: string }>('package.json');
  const compiledReleases = compileReleases();
  const releases = ReleasesIndexSchema.parse({
    $schema: `${config.siteUrl}/schema/releases.v1.json`,
    schemaVersion: 1,
    package: pkg.name,
    latest: compiledReleases[0]?.version ?? pkg.version,
    releases: compiledReleases,
  });
  if (!matchesCommitted(`${registryDir}/data/releases.json`, releases)) {
    drifted.push(`${registryDir}/data/releases.json`);
  }

  const assets = buildAssetsManifest(config);
  if (!matchesCommitted(`${registryDir}/data/assets.json`, assets)) {
    drifted.push(`${registryDir}/data/assets.json`);
  }
  for (const [rel, expectedText] of [
    [`${registryDir}/public/boilerplate.txt`, renderBoilerplate(assets)],
    [`${registryDir}/public/boilerplate-minimal.txt`, renderBoilerplateMinimal(assets)],
  ] as const) {
    const abs = join(repoRoot, rel);
    if (!existsSync(abs) || readFileSync(abs, 'utf8').replace(/\r\n/g, '\n') !== expectedText) {
      drifted.push(rel);
    }
  }

  const issues = validateAll();
  const errors = issues.filter(i => i.level === 'error');
  const warnings = issues.filter(i => i.level === 'warning');

  for (const file of drifted) {
    console.error(`DRIFT ${file}`);
  }
  for (const issue of cli.quiet ? errors : issues) {
    console.log(`${issue.level.toUpperCase()} [${issue.component}] ${issue.rule}: ${issue.message}`);
  }

  const elapsedMs = Math.round(performance.now() - started);
  console.log(
    `docs:check complete in ${elapsedMs}ms (${drifted.length} drifted file(s), ${errors.length} error(s), ${warnings.length} warning(s))`,
  );

  if (drifted.length > 0 || errors.length > 0) {
    if (drifted.length > 0) {
      console.error('Run `npm run docs:sync` to regenerate drifted docs artifacts.');
    }
    process.exitCode = 1;
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  checkDocs();
}
