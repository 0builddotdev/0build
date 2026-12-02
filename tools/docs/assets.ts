import { existsSync } from 'node:fs';
import { join } from 'node:path';

import {
  AssetsManifestSchema,
  BundleMetadataMapSchema,
  OverrideSchema,
  type AssetsManifest,
  type BundleMetadataMap,
  type JsAsset,
  type StabilityStatus,
} from '../../src/docs/schema/index.ts';
// @ts-expect-error config/base.js is plain ESM without a .d.ts file
import { BUNDLES as RAW_BUNDLES } from '../../config/base.js';
import { docsDir, loadDocsConfig, readJsonFile, repoRoot, type DocsConfig } from './util.ts';

export interface RawBundleEntry {
  key: string;
  entry: string;
  globalName: string;
  fileName: string;
  diskPath: string;
  tier: 'root' | 'essentials' | 'runtime' | 'pack';
}

export const BUNDLES = RAW_BUNDLES as readonly RawBundleEntry[];

export function loadBundleMetadata(): BundleMetadataMap {
  return BundleMetadataMapSchema.parse(
    readJsonFile<unknown>(`${docsDir}/assets/bundles.json`),
  );
}

export function validateAssetsMetadata(
  meta: BundleMetadataMap = loadBundleMetadata(),
): { missing: string[]; stale: string[] } {
  const bundleKeys = new Set(BUNDLES.map(b => b.key));
  const metaKeys = new Set(Object.keys(meta.js));

  const missing = [...bundleKeys].filter(k => !metaKeys.has(k)).sort();
  const stale = [...metaKeys].filter(k => !bundleKeys.has(k)).sort();

  return { missing, stale };
}

function toDistRelPath(diskPath: string): string {
  return diskPath.startsWith('dist/') ? diskPath.slice('dist/'.length) : diskPath;
}

function derivePackStatus(
  info: BundleMetadataMap['js'][string],
): { status?: StabilityStatus; statusNote?: string } {
  if (info.status && info.status !== 'stable') {
    return { status: info.status, ...(info.statusNote ? { statusNote: info.statusNote } : {}) };
  }

  if (!info.components || info.components.length === 0) {
    return {};
  }

  const statuses: (StabilityStatus | undefined)[] = [];
  const notes: string[] = [];

  for (const id of info.components) {
    const overrideRel = `${docsDir}/overrides/${id}.json`;
    if (!existsSync(join(repoRoot, overrideRel))) {
      statuses.push('stable');
      continue;
    }
    const override = OverrideSchema.parse(readJsonFile<unknown>(overrideRel));
    statuses.push(override.status ?? 'stable');
    if (override.statusNote) notes.push(override.statusNote);
  }

  const first = statuses[0];
  if (first && first !== 'stable' && statuses.every(s => s === first)) {
    return {
      status: first,
      ...(info.statusNote ?? notes[0] ? { statusNote: info.statusNote ?? notes[0] } : {}),
    };
  }

  return {};
}

export function buildAssetsManifest(
  config: DocsConfig = loadDocsConfig(),
  versionOverride?: string,
): AssetsManifest {
  const pkg = readJsonFile<{ version: string }>('package.json');
  const version = versionOverride ?? pkg.version;
  const meta = loadBundleMetadata();
  const { missing, stale } = validateAssetsMetadata(meta);

  if (missing.length > 0 || stale.length > 0) {
    throw new Error(
      `Bundle metadata mismatch in ${docsDir}/assets/bundles.json: missing=[${missing.join(', ')}] stale=[${stale.join(', ')}]`,
    );
  }

  const head: JsAsset[] = [];
  const body: JsAsset[] = [];

  // Preserve load order: root (core) -> essentials in head; runtime -> packs in body.
  const orderedBundles = [
    ...BUNDLES.filter(b => b.tier === 'root'),
    ...BUNDLES.filter(b => b.tier === 'essentials'),
    ...BUNDLES.filter(b => b.tier === 'runtime'),
    ...BUNDLES.filter(b => b.tier === 'pack'),
  ];

  for (const bundle of orderedBundles) {
    const info = meta.js[bundle.key];
    const derived = derivePackStatus(info);
    const asset: JsAsset = {
      key: bundle.key,
      path: toDistRelPath(bundle.diskPath),
      tier: bundle.tier,
      required: bundle.tier === 'root' || bundle.tier === 'essentials',
      ...(derived.status ? { status: derived.status } : {}),
      ...(derived.statusNote ? { statusNote: derived.statusNote } : {}),
      ...(info.components ? { components: info.components } : {}),
      provides: info.provides,
      needsFromEssentials: info.needsFromEssentials,
      comment: info.comment,
    };

    if (bundle.tier === 'root' || bundle.tier === 'essentials') {
      head.push(asset);
    } else {
      body.push(asset);
    }
  }

  return AssetsManifestSchema.parse({
    $schema: `${config.siteUrl}/schema/assets.v1.json`,
    schemaVersion: 1,
    version,
    cdnBase: `https://cdn.jsdelivr.net/gh/0builddotdev/0build@${version}/dist`,
    css: meta.css,
    js: { head, body },
  });
}

function wrapLines(text: string, width: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (current === '') {
      current = word;
    } else if (current.length + 1 + word.length <= width) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);

  return lines.length > 0 ? lines : [''];
}

function renderCheatSheet(packs: JsAsset[]): string[] {
  const keyW = 10;
  const provW = 42;
  const lines: string[] = [
    '  PACK CHEAT SHEET',
    '  ----------------',
    `  ${'Pack'.padEnd(keyW)}| ${'Provides'.padEnd(provW)} | Needs from essentials`,
    `  ${'-'.repeat(keyW)}|${'-'.repeat(provW + 2)}|----------------------`,
  ];

  for (const pack of packs) {
    const prefix =
      pack.status && pack.status !== 'stable' ? `[${pack.status.toUpperCase()}] ` : '';
    const provLines = wrapLines(`${prefix}${pack.provides ?? ''}`, provW);
    const needLines = wrapLines(pack.needsFromEssentials ?? '—', 24);
    const rowCount = Math.max(provLines.length, needLines.length);

    for (let i = 0; i < rowCount; i++) {
      const k = i === 0 ? pack.key.padEnd(keyW) : ' '.repeat(keyW);
      const p = (provLines[i] ?? '').padEnd(provW);
      const n = needLines[i] ?? '';
      lines.push(`  ${k}| ${p} | ${n}`.trimEnd());
    }
  }

  return lines;
}

const THEME_BOOTSTRAP_LINES = [
  '    <script>',
  '      const htmlElement = document.documentElement;',
  '',
  '      const __Z_THEME__ = JSON.parse(',
  '        localStorage.getItem("__Z_THEME__") || "{}",',
  '      );',
  '',
  '      if (',
  '        __Z_THEME__.mode === "dark" ||',
  '        (!__Z_THEME__.mode &&',
  '          window.matchMedia("(prefers-color-scheme: dark)").matches)',
  '      ) {',
  '        htmlElement.classList.add("dark");',
  '      } else {',
  '        htmlElement.classList.remove("dark");',
  '      }',
  '',
  '      htmlElement.classList.add(__Z_THEME__.layout || "z-layout-small");',
  '    </script>',
];

const RUNTIME_CONFIG_LINES = [
  '    <script>',
  '      window.zRuntime = window.zRuntime || {};',
  '',
  '      zRuntime.debug = true;',
  '    </script>',
];

export function renderBoilerplate(assets: AssetsManifest): string {
  const packs = assets.js.body.filter(j => j.tier === 'pack');
  const runtime = assets.js.body.find(j => j.tier === 'runtime');
  const essentialsProvides = assets.js.head.find(j => j.key === 'essentials')?.provides ?? '';

  const headerLines = [
    '<!doctype html>',
    '<!--',
    `  0build ${assets.version} boilerplate`,
    '  ========================',
    '',
    '  LOAD ORDER / DEPENDENCIES',
    '  -------------------------',
    '  1. core.iife.js        REQUIRED. Everything else depends on it.',
    '  2. essentials.iife.js  REQUIRED in practice. Depends on core, and exports the',
    '                         globals zDialog, zAnimation, zCss, zGesture, zSvg that',
    '                         most packs rely on (see table below).',
    '  3. runtime.iife.js     OPTIONAL. Independent (JIT CSS). No dependencies.',
    '  4. pack/*.iife.js      OPTIONAL. Include only what the page uses. Each pack',
    '                         depends on core and (usually) essentials, but NOT on',
    '                         other packs, so their order relative to each other',
    '                         does not matter.',
    '',
    ...renderCheatSheet(packs),
    '',
    ...wrapLines(`Essentials itself includes: ${essentialsProvides}.`, 72).map(l => `  ${l}`),
    '-->',
  ];

  const cssLines: string[] = [];
  for (const css of assets.css) {
    cssLines.push(
      `    <!-- ${css.comment ?? css.key} -->`,
      '    <link',
      '      rel="stylesheet"',
      `      href="${assets.cdnBase}/${css.path}"`,
      '    />',
      '',
    );
  }

  const headJsLines: string[] = [];
  for (const js of assets.js.head) {
    headJsLines.push(
      `    <!-- ${js.comment ?? js.key} -->`,
      '    <script',
      `      src="${assets.cdnBase}/${js.path}"`,
      '      type="module"',
      '    ></script>',
      '',
    );
  }

  const bodyLines: string[] = [
    '    <!-- CODE HERE -->',
    '',
    '    <!--',
    '      Runtime config. Must be defined BEFORE the runtime script loads.',
    '      `debug = true` is a development setting; consider removing or',
    '      setting it to false in production.',
    '    -->',
    ...RUNTIME_CONFIG_LINES,
    '',
  ];

  if (runtime) {
    bodyLines.push(
      `    <!-- ${runtime.comment ?? 'OPTIONAL: Runtime (JIT CSS)'} -->`,
      '    <script',
      `      src="${assets.cdnBase}/${runtime.path}"`,
      '      type="module"',
      '    ></script>',
      '',
    );
  }

  bodyLines.push(
    '    <!--',
    '      OPTIONAL: Component packs.',
    '      Load after core + essentials. Order among packs does not matter.',
    '      Delete any pack you don\'t use to cut page weight.',
    '    -->',
    '',
  );

  for (const pack of packs) {
    if (pack.status === 'experimental') {
      bodyLines.push(
        `    <!-- EXPERIMENTAL — ${pack.comment ?? pack.key} (uncomment to opt in) -->`,
        '    <!--',
        '    <script',
        `      src="${assets.cdnBase}/${pack.path}"`,
        '      type="module"',
        '    ></script>',
        '    -->',
        '',
      );
    } else {
      bodyLines.push(
        `    <!-- ${pack.comment ?? pack.key} -->`,
        '    <script',
        `      src="${assets.cdnBase}/${pack.path}"`,
        '      type="module"',
        '    ></script>',
        '',
      );
    }
  }

  const lines = [
    ...headerLines,
    '<html class="z-not-ready" lang="en">',
    '  <head>',
    '    <meta charset="utf-8" />',
    '    <meta name="viewport" content="width=device-width" />',
    '    <title>0build</title>',
    '',
    ...cssLines,
    '    <!-- Theme bootstrap (inline, runs before first paint) -->',
    ...THEME_BOOTSTRAP_LINES,
    '',
    ...headJsLines.slice(0, -1),
    '  </head>',
    '  <body class="bg color" style="--bg: var(--z-bg); --color: var(--z-bg-f)">',
    ...bodyLines.slice(0, -1),
    '  </body>',
    '</html>',
  ];

  return lines.join('\n') + '\n';
}

export function renderBoilerplateMinimal(assets: AssetsManifest): string {
  const cssLinks = assets.css.map(
    css => `    <link rel="stylesheet" href="${assets.cdnBase}/${css.path}" />`,
  );
  const headScripts = assets.js.head.map(
    js => `    <script src="${assets.cdnBase}/${js.path}" type="module"></script>`,
  );
  // Option A: omit experimental packs from minimal copy-paste starter
  const bodyScripts = assets.js.body
    .filter(js => js.status !== 'experimental')
    .map(js => `    <script src="${assets.cdnBase}/${js.path}" type="module"></script>`);

  const lines = [
    '<!doctype html>',
    '<html class="z-not-ready" lang="en">',
    '  <head>',
    '    <meta charset="utf-8" />',
    '    <meta name="viewport" content="width=device-width" />',
    '    <title>0build</title>',
    ...cssLinks,
    ...THEME_BOOTSTRAP_LINES,
    ...headScripts,
    '  </head>',
    '  <body class="bg color" style="--bg: var(--z-bg); --color: var(--z-bg-f)">',
    '    <!-- CODE HERE -->',
    ...RUNTIME_CONFIG_LINES,
    ...bodyScripts,
    '  </body>',
    '</html>',
  ];

  return lines.join('\n') + '\n';
}
