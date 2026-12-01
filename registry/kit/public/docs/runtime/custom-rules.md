# zRuntime — Custom Rules & Layers

> Part of the [zRuntime](https://next.0build.dev/docs/runtime.md) reference ([compact](https://next.0build.dev/docs/runtime.compact.md)).

## `Rule` Interface Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `selector` | `string` | ✓ | Base utility class name this rule matches (for example `opacity` or `[m]`). |
| `properties` | `string \| string[]` | ✓ | CSS property name or ordered array of property names emitted by the rule. |
| `dark` | `boolean` | — | Whether the rule generates `.dark` scoped variants. |
| `placeholders` | `Record<string, string>` | — | Map of template placeholder tokens (for example `{var}`) in `values` to variable base names. |
| `layer` | `string` | — | Target CSS cascade layer: `components`, `styles` (default), or `utilities`. |
| `impliedPseudo` | `string` | — | Optional pseudo-selector suffix automatically appended to generated rules. |
| `fallback` | `string` | — | Optional CSS fallback value placed inside `var(--name, fallback)` when `arbitrary: true`. |
| `arbitrary` | `boolean` | — | When `true`, emits `var(--...)` directly from the computed CSS variable instead of static `values`. |
| `values` | `string[]` | ✓ | CSS value template(s) corresponding to `properties` (required unless `arbitrary: true`). |

## Cascade Layers

Generated rules are grouped in order: `@layer components` → `@layer styles` → `@layer utilities`.
