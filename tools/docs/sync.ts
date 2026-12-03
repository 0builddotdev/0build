import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import type { Manifest } from '../../src/docs/schema/index.ts';
import { buildBundle } from './build-bundle.ts';
import { buildRecord } from './build-registry.ts';
import { CANARY_IDS, components } from './components.ts';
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
  writeJsonFile,
} from './util.ts';
import { validateAll } from './validate.ts';

function syncDocs(): void {
  const started = performance.now();
  const cli = parseDocsCli();
  const config = loadDocsConfig();

  const knownIds = new Set(components.map(c => c.id));
  const requestedSet = new Set(cli.ids);
  const specialTokens = new Set(['utilities', 'runtime']);

  for (const id of cli.ids) {
    if (!knownIds.has(id) && !specialTokens.has(id)) {
      throw new Error(`Unknown docs target "${id}"`);
    }
  }

  const componentIds = cli.ids.filter(id => knownIds.has(id));
  const fullRun = cli.ids.length === 0;
  const runComponents = fullRun
    ? components
    : components.filter(c => componentIds.includes(c.id));
  const runUtilities =
    fullRun ||
    requestedSet.has('utilities') ||
    !existsSync(join(repoRoot, `${registryDir}/data/utilities.json`));
  const runRuntime =
    fullRun ||
    requestedSet.has('runtime') ||
    !existsSync(join(repoRoot, `${registryDir}/data/runtime.json`));

  for (const source of runComponents) {
    const ts = source.ts
      ? extractTsFacts(source)
      : source.singleton
        ? singletonFacts(source)
        : cssOnlyFacts(source);
    const clsDefaults = ts.parts.items.map(item => item.defaultCls).filter(Boolean);
    const css = extractCssFacts(source, ts.tag, clsDefaults);
    const facts = { ...ts, ...css };

    writeJsonFile(`${registryDir}/extracted/${source.id}.json`, facts);
    const record = buildRecord(source.id, facts, config);
    const dataPath = `${registryDir}/data/components/${source.id}.json`;

    if (record.status === 'deprecated') {
      rmSync(join(repoRoot, dataPath), { force: true });
    } else {
      writeJsonFile(dataPath, record);
    }
  }

  if (runUtilities) {
    const utilities = extractUtilities(config);
    writeJsonFile(`${registryDir}/extracted/utilities.json`, utilities);
    writeJsonFile(`${registryDir}/data/utilities.json`, utilities);
  }

  if (runRuntime) {
    const runtime = extractRuntime(config);
    writeJsonFile(`${registryDir}/extracted/runtime.json`, runtime);
    writeJsonFile(`${registryDir}/data/runtime.json`, runtime);
  }

  buildBundle(config, { quiet: cli.quiet });

  if (cli.updateGoldens) {
    for (const id of CANARY_IDS) {
      for (const [src, dst] of [
        [`${registryDir}/extracted/${id}.json`, `tools/docs/__golden__/${id}.extracted.json`],
        [`${registryDir}/data/components/${id}.json`, `tools/docs/__golden__/${id}.component.json`],
        [`${registryDir}/public/docs/components/${id}.md`, `tools/docs/__golden__/${id}.md`],
      ] as const) {
        const text = readFileSync(join(repoRoot, src), 'utf8').replace(/\r\n/g, '\n');
        writeFileSync(join(repoRoot, dst), text, 'utf8');
      }
    }
  }

  const issues = validateAll();
  const errors = issues.filter(i => i.level === 'error');
  const warnings = issues.filter(i => i.level === 'warning');

  const manifestPath = `${registryDir}/manifest.json`;
  if (existsSync(join(repoRoot, manifestPath))) {
    const manifest = readJsonFile<Manifest>(manifestPath);
    manifest.validated = errors.length === 0;
    writeJsonFile(manifestPath, manifest);
  }

  for (const issue of cli.quiet ? errors : issues) {
    console.log(`${issue.level.toUpperCase()} [${issue.component}] ${issue.rule}: ${issue.message}`);
  }

  const elapsedMs = Math.round(performance.now() - started);
  console.log(
    `docs:sync complete in ${elapsedMs}ms (${runComponents.length} component(s)${runUtilities ? ', utilities' : ''}${runRuntime ? ', runtime' : ''}, ${errors.length} error(s), ${warnings.length} warning(s), siteUrl=${config.siteUrl})`,
  );

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  syncDocs();
}
