import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Node, SyntaxKind } from 'ts-morph';

import {
  BREAKPOINTS,
  COLORS,
  INTENSITIES,
  PSEUDO_CLASSES,
  PSEUDO_ELEMENTS,
} from '../../registry/runtime/common.ts';
import {
  RuntimeOverrideSchema,
  RuntimeRegistrySchema,
  type RuntimeApiItem,
  type RuntimeEvent,
  type RuntimeHook,
  type RuntimePlugin,
  type RuntimeRegistry,
  type RuntimeRuleField,
} from '../../src/docs/schema/index.ts';
import { getOrAddSourceFile, getSharedProject } from './extract-ts.ts';
import {
  docsDir,
  loadDocsConfig,
  parseDocsCli,
  readJsonFile,
  registryDir,
  repoRoot,
  writeJsonFile,
  type DocsConfig,
} from './util.ts';

function extractPlugins(
  mainText: string,
  override: ReturnType<typeof RuntimeOverrideSchema.parse>,
): { plugins: RuntimePlugin[]; events: RuntimeEvent[] } {
  const project = getSharedProject();
  const mainFile = getOrAddSourceFile(project, join(repoRoot, 'src/js/runtime/main.ts'));

  // Determine plugin registration order from `.use(...)` calls in main.ts
  const importPathByVar = new Map<string, string>();
  for (const imp of mainFile.getImportDeclarations()) {
    const spec = imp.getModuleSpecifierValue();
    if (!spec.startsWith('./plugins/')) continue;
    const rel = `src/js/runtime/${spec.slice(2)}.ts`;
    for (const named of imp.getNamedImports()) {
      importPathByVar.set(named.getName(), rel);
    }
  }

  const orderedVars: string[] = [];
  for (const m of mainText.matchAll(/\.use\(\s*([A-Za-z0-9_]+)\s*\)/g)) {
    if (importPathByVar.has(m[1])) {
      orderedVars.push(m[1]);
    }
  }

  const eventSet = new Set<string>();
  const plugins: RuntimePlugin[] = [];

  for (const varName of orderedVars) {
    const relFile = importPathByVar.get(varName)!;
    const absFile = join(repoRoot, relFile);
    if (!existsSync(absFile)) continue;

    const src = getOrAddSourceFile(project, absFile);
    const text = readFileSync(absFile, 'utf8');

    const decl = src.getVariableDeclaration(varName);
    const init = decl?.getInitializerIfKind(SyntaxKind.ObjectLiteralExpression);

    let pluginName = varName;
    const hooks: string[] = [];

    if (init) {
      const nameProp = init.getProperty('name');
      if (nameProp && Node.isPropertyAssignment(nameProp)) {
        const val = nameProp.getInitializer();
        if (val && Node.isStringLiteral(val)) {
          pluginName = val.getLiteralValue();
        }
      }

      for (const prop of init.getProperties()) {
        if (Node.isPropertyAssignment(prop) || Node.isMethodDeclaration(prop)) {
          const propName = prop.getName();
          if (propName.startsWith('on')) {
            hooks.push(propName);
          }
        }
      }
    }

    const configKeys = new Set<string>();
    for (const m of text.matchAll(/zRuntime\??\.([A-Za-z0-9_]+)/g)) {
      const key = m[1];
      if (key !== 'debug') {
        configKeys.add(key);
      }
    }

    const pluginEvents = new Set<string>();
    for (const m of text.matchAll(/new CustomEvent\(\s*['"](z-runtime:[^'"]+)['"]/g)) {
      pluginEvents.add(m[1]);
      eventSet.add(m[1]);
    }

    plugins.push({
      name: pluginName,
      file: relFile,
      hooks,
      configKeys: [...configKeys].sort(),
      events: [...pluginEvents].sort(),
      description: override.plugins[pluginName] ?? '',
    });
  }

  const events: RuntimeEvent[] = [...eventSet].sort().map(name => ({
    name,
    description: override.events[name] ?? '',
  }));

  return { plugins, events };
}

function extractPluginHooks(
  override: ReturnType<typeof RuntimeOverrideSchema.parse>,
): RuntimeHook[] {
  const project = getSharedProject();
  const mainFile = getOrAddSourceFile(project, join(repoRoot, 'src/js/runtime/main.ts'));
  const iface = mainFile.getInterface('ZRuntimePlugin');
  if (!iface) return [];

  const hooks: RuntimeHook[] = [];
  for (const prop of iface.getProperties()) {
    const name = prop.getName();
    if (!name.startsWith('on')) continue;
    const typeText = prop.getTypeNode()?.getText() ?? 'unknown';
    hooks.push({
      name,
      signature: typeText.replace(/\s+/g, ' ').trim(),
      description: override.pluginHooks[name] ?? '',
    });
  }
  return hooks;
}

function extractApi(
  mainText: string,
  plugins: RuntimePlugin[],
  override: ReturnType<typeof RuntimeOverrideSchema.parse>,
): RuntimeApiItem[] {
  const items: RuntimeApiItem[] = [];
  const seen = new Set<string>();

  // Config flags (always includes debug, plus plugin-read config keys)
  const configDefaults: Record<string, string> = {
    debug: 'boolean (default: false)',
    safelist: '(string | SafelistDescriptor)[]',
    customRules: 'Rule[]',
  };

  items.push({
    name: 'debug',
    kind: 'config',
    signature: configDefaults.debug,
    description: override.api.debug ?? '',
  });
  seen.add('debug');

  for (const plugin of plugins) {
    for (const key of plugin.configKeys) {
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({
        name: key,
        kind: 'config',
        signature: configDefaults[key] ?? 'unknown',
        description: override.api[key] ?? '',
      });
    }
  }

  // Extract Object.assign((window as any).zRuntime, { ... }) entries from main.ts
  const project = getSharedProject();
  const mainFile = getOrAddSourceFile(project, join(repoRoot, 'src/js/runtime/main.ts'));

  for (const call of mainFile.getDescendantsOfKind(SyntaxKind.CallExpression)) {
    if (call.getExpression().getText() !== 'Object.assign') continue;
    const arg1 = call.getArguments()[1];
    if (!arg1 || !Node.isObjectLiteralExpression(arg1)) continue;

    for (const prop of arg1.getProperties()) {
      if (Node.isPropertyAssignment(prop)) {
        const name = prop.getName();
        if (name.startsWith('_') || seen.has(name)) continue;
        seen.add(name);
        const initText = prop.getInitializer()?.getText() ?? '';
        const kind: RuntimeApiItem['kind'] = initText.includes('=>') ? 'method' : 'helper';
        const signature =
          name === 'refresh' || name === 'regenerate'
            ? '() => void'
            : name === 'getCache'
              ? '() => Map<string, CssRule>'
              : name === 'getRules'
                ? '() => Rule[]'
                : 'function';
        items.push({
          name,
          kind,
          signature,
          description: override.api[name] ?? '',
        });
      } else if (Node.isShorthandPropertyAssignment(prop)) {
        const name = prop.getName();
        if (name.startsWith('_') || seen.has(name)) continue;
        seen.add(name);
        items.push({
          name,
          kind: 'helper',
          signature: 'function',
          description: override.api[name] ?? '',
        });
      }
    }
  }

  // Ensure helper signatures match functions.ts if needed
  void mainText;
  return items;
}

function extractRuleFields(
  override: ReturnType<typeof RuntimeOverrideSchema.parse>,
): RuntimeRuleField[] {
  const project = getSharedProject();
  const rulesFile = getOrAddSourceFile(project, join(repoRoot, 'registry/runtime/rules.ts'));
  const fields: RuntimeRuleField[] = [];
  const seen = new Set<string>();

  const baseIface = rulesFile.getInterface('BaseRule');
  if (baseIface) {
    for (const prop of baseIface.getProperties()) {
      const name = prop.getName();
      seen.add(name);
      fields.push({
        name,
        type: (prop.getTypeNode()?.getText() ?? 'unknown').replace(/\s+/g, ' ').trim(),
        required: !prop.hasQuestionToken(),
        description: override.ruleFields[name] ?? '',
      });
    }
  }

  // Union variants from `export type Rule = BaseRule & (...)`
  const ruleAlias = rulesFile.getTypeAlias('Rule');
  if (ruleAlias) {
    for (const member of ruleAlias.getDescendantsOfKind(SyntaxKind.PropertySignature)) {
      const name = member.getName();
      if (seen.has(name)) continue;
      seen.add(name);
      const typeText = (member.getTypeNode()?.getText() ?? 'unknown').replace(/\s+/g, ' ').trim();
      fields.push({
        name,
        type: name === 'arbitrary' ? 'boolean' : typeText,
        required: name === 'values',
        description: override.ruleFields[name] ?? '',
      });
    }
  }

  return fields;
}

export function extractRuntime(config: DocsConfig = loadDocsConfig()): RuntimeRegistry {
  const override = RuntimeOverrideSchema.parse(
    readJsonFile<unknown>(`${docsDir}/overrides/_runtime.json`),
  );
  const mainText = readFileSync(join(repoRoot, 'src/js/runtime/main.ts'), 'utf8');

  const breakpoints = Object.entries(BREAKPOINTS).map(([key, minWidth]) => ({ key, minWidth }));
  const { plugins, events } = extractPlugins(mainText, override);
  const pluginHooks = extractPluginHooks(override);
  const api = extractApi(mainText, plugins, override);
  const ruleFields = extractRuleFields(override);

  const layers: string[] = [];
  const layerMatch = mainText.match(/const layerSets\s*=\s*\{([\s\S]*?)\};/);
  if (layerMatch) {
    for (const m of layerMatch[1].matchAll(/^\s*([a-zA-Z0-9_-]+):\s*\{/gm)) {
      layers.push(m[1]);
    }
  }

  return RuntimeRegistrySchema.parse({
    $schema: `${config.siteUrl}/schema/runtime.v1.json`,
    schemaVersion: 1,
    breakpoints,
    pseudoClasses: [...PSEUDO_CLASSES],
    pseudoElements: [...PSEUDO_ELEMENTS],
    colors: [...COLORS],
    intensities: [...INTENSITIES],
    layers: layers.length > 0 ? layers : ['components', 'styles', 'utilities'],
    api,
    plugins,
    pluginHooks,
    ruleFields,
    events,
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const cli = parseDocsCli();
  const config = loadDocsConfig();
  const registry = extractRuntime(config);
  writeJsonFile(`${registryDir}/extracted/runtime.json`, registry);
  writeJsonFile(`${registryDir}/data/runtime.json`, registry);
  if (cli.quiet) {
    console.log(
      `extract-runtime: ${registry.plugins.length} plugins, ${registry.api.length} api items, ${registry.colors.length} colors`,
    );
  } else {
    console.log(`${registryDir}/extracted/runtime.json`);
    console.log(`${registryDir}/data/runtime.json`);
  }
}
