# zRuntime — Plugins & Hooks

> Part of the [zRuntime](https://next.0build.dev/docs/runtime.md) reference ([compact](https://next.0build.dev/docs/runtime.compact.md)).

## Built-in Plugins (Execution Order)

| Plugin | Source | Hooks | Config Keys | Events | Description |
| --- | --- | --- | --- | --- | --- |
| `cls-prevention` | `src/js/runtime/plugins/cls-prevention.ts` | `onInit`, `onAfterInject` | — | `z-runtime:init`, `z-runtime:ready` | Dispatches `z-runtime:init` / `z-runtime:ready` and swaps `z-not-ready` to `z-ready` on `<html>` after CSS injection. |
| `custom-rules` | `src/js/runtime/plugins/custom-rules.ts` | `onRulesLoad` | `customRules` | — | Validates and merges `window.zRuntime.customRules` into the active rule list. |
| `inline-vars` | `src/js/runtime/plugins/inline-vars.ts` | `onElementScan` | — | — | Expands `class=value` shorthands (colors, `/o` opacity, auto-bracketed scale redirects) into inline CSS variables and reports missing variables in debug mode. |
| `dom-extractor` | `src/js/runtime/plugins/dom-extractor.ts` | `onElementScan` | — | — | Scans `[class]` elements for interactive pseudo-class/pseudo-element tokens and warns when paired `content-before`/`content-after` classes are missing. |
| `safelist` | `src/js/runtime/plugins/safelist.ts` | `onAdditionalClasses` | `safelist` | — | Expands `window.zRuntime.safelist` strings and `{ class, states, prefixes, dark }` combinations into compiled classes. |
| `arbitrary-properties` | `src/js/runtime/plugins/arbitrary-properties.ts` | `onElementScan` | — | — | Parses `[property]={value}` tokens (including dark, breakpoint, and state variants) and registers one-off rules into `@layer utilities`. |

## `ZRuntimePlugin` Lifecycle Hooks

| Hook | Signature | Description |
| --- | --- | --- |
| `onInit` | `(core: ZRuntimeCore) => void` | Runs immediately when a plugin is registered via `.use(plugin)`. |
| `onRulesLoad` | `(rules: Rule[], core: ZRuntimeCore) => Rule[]` | Transforms or extends the active `Rule[]` array at the start of `generate()`. |
| `onElementScan` | `(element: Element, rules: Rule[], core: ZRuntimeCore) => ParsedClass[]` | Inspects each `[class]` DOM element and returns `ParsedClass[]` entries to compile. |
| `onAdditionalClasses` | `(core: ZRuntimeCore) => ParsedClass[]` | Provides extra `ParsedClass[]` entries not present in the DOM (such as safelists). |
| `onBeforeInject` | `(generatedCss: GeneratedCSS, core: ZRuntimeCore) => GeneratedCSS` | Transforms the grouped `GeneratedCSS` layers right before `<style>` injection. |
| `onAfterInject` | `(core: ZRuntimeCore) => void` | Runs after `<style id="z-interactive-styles">` has been updated. |
