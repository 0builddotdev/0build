# zRuntime — API & Events

> Part of the [zRuntime](https://next.0build.dev/docs/runtime.md) reference ([compact](https://next.0build.dev/docs/runtime.compact.md)).

## `window.zRuntime` API

| Property / Method | Kind | Signature | Description |
| --- | --- | --- | --- |
| `zRuntime.debug` | config | `boolean (default: false)` | Boolean flag enabling per-plugin diagnostics in the browser console during development. |
| `zRuntime.customRules` | config | `Rule[]` | Array of custom `Rule` definitions merged ahead of style generation (matching selectors replace built-ins). |
| `zRuntime.safelist` | config | `(string \| SafelistDescriptor)[]` | Array of class strings or descriptor objects to pre-generate even when absent from the initial DOM. |
| `zRuntime.refresh` | method | `() => void` | Clears the internal rule cache and runs style generation from scratch. |
| `zRuntime.regenerate` | method | `() => void` | Re-runs style generation while preserving the existing rule cache. |
| `zRuntime.getCache` | method | `() => Map<string, CssRule>` | Returns the internal `Map` of compiled CSS rules keyed by class, state, theme, and breakpoint. |
| `zRuntime.getRules` | method | `() => Rule[]` | Returns the merged array of active built-in and custom `Rule` definitions. |
| `zRuntime.decoder` | helper | `function` | Parses a raw utility class token into a structured `ParsedClass` descriptor. |
| `zRuntime.encoder` | helper | `function` | Serializes a `ParsedClass` descriptor back into a utility class token string. |
| `zRuntime.escaper` | helper | `function` | Escapes special CSS selector characters (such as `:`, `[`, `]`, `/`) for generated rules. |
| `zRuntime.variable` | helper | `function` | Computes the expected CSS custom property name for a class, breakpoint, theme, and state. |

## DOM Events

| Event | Description |
| --- | --- |
| `z-runtime:init` | Dispatched on `document` when the CLS-prevention plugin initializes. |
| `z-runtime:ready` | Dispatched on `document` after runtime styles have been injected and `z-not-ready` has swapped to `z-ready`. |
