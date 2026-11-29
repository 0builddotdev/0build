# Theme Toggle (`<z-lsh>`)

> Button that applies a theme/group value as a class on the document root, persisted in localStorage and synced across instances.

- **Kind:** hwc
- **Category:** navigation
- **Inherits:** `Hwc`, `Base`

## Examples

### Dark Mode Toggle

`group="mode"` with `toggle` flips the `dark` class on `<html>`; the choice persists under `__Z_THEME__` and syncs across instances. Other groups apply their value as a root class (e.g. `theme-ocean`).

```html
<z-lsh group="mode" toggle>
  <template data-fn="template">Toggle theme</template>
</z-lsh>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `value` | `string` | `''` | — | Value applied to the group when clicked (e.g. `dark`, `light`, or a theme class like `theme-ocean`). |
| `group` | `string` | `''` | — | Configuration group the value belongs to; `mode` is special-cased to toggle the `dark` class on `<html>`. |
| `prevent-autoupdate` | `boolean` | `false` | — | Opts out of listening to other instances' `z-lsh:change` events. |
| `toggle` | `boolean` | `false` | — | In the `mode` group, flips between dark and light instead of applying a fixed value. |

### Inherited from `Hwc`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `i18n` | `string` | `''` | `Hwc` | Per-instance text overrides as `key: text` pairs, merged over the global `z-i18n` script and the built-in defaults. |
| `floating` | `string` | `''` | `Hwc` | Floating UI placement options (for example `offset` and `shiftPadding`) parsed as `key: value` pairs. |
| `force-prevent-rerender` | `boolean` | `false` | `Hwc` | Skips re-rendering after the first render; an existing `data-host-inner` child is adopted as the rendered DOM. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `button`. Default `stl` target: `button`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `button` | `z-lsh` | ✓ | ✓ | The toggle button (default `z-lsh`); the default `cls`/`stl` target. Receives `z-active` while its value is active. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `active-label` | `Active` | Suffix appended when the value is active. |
| `aria-label` | `Toggle theme` | Base accessible label of the button. |
| `switch-to-dark` | `Switch to dark mode` | Toggle-mode label suffix when currently light. |
| `switch-to-light` | `Switch to light mode` | Toggle-mode label suffix when currently dark. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-lsh:before-change` | ✓ | `{ group: string; value: string; previousValue: string; config: { [group: string]: string; } }` | Cancelable; fires before applying a value. Detail: `group`, `value`, `previousValue`, `config`. |
| `z-lsh:change` | — | `{ group: string; value: string; previousValue: string; config: { [group: string]: string; } }` | Fires after a value is applied and persisted, with the same detail; other instances sync from it. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |

## Child Content

- `<script data-fn="config">` — JSON configuration script parsed by the base class (i18n, cls, stl, floating).

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `config` | Marks the script as configuration (value: `config`). |
  | `data-reactive` | — | `boolean` | Re-parses the configuration when the script mutates. |

- `<select data-fn="data-source">` — Hidden select parsed into grouped option data by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `data-source` | Marks the select as the data source (value: `data-source`). |
  | `data-reactive` | — | `boolean` | Re-parses the options when the select mutates. |

  - `<optgroup>` — Groups options under a label.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `label` | ✓ | `string` | Group header text; also the default group key. |
    | `disabled` | — | `boolean` | Disables every option in the group. |
    | `data-key` | — | `string` | Overrides the group key used in the parsed data. |
    | `data-keywords` | — | `comma-separated string` | Comma-separated keywords stored with the group's data. |

    - `<option>` — One option entry within the group.

      | Attribute | Required | Type | Description |
      | --- | --- | --- | --- |
      | `value` | — | `string` | Value carried by this option in the parsed data. |
      | `disabled` | — | `boolean` | Makes the option non-selectable. |
      | `selected` | — | `boolean` | Marks the option as initially selected. |
      | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated; searched alongside the label and value. |

  - `<option>` — One ungrouped option entry.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `value` | — | `string` | Value carried by this option in the parsed data. |
    | `disabled` | — | `boolean` | Makes the option non-selectable. |
    | `selected` | — | `boolean` | Marks the option as initially selected. |
    | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated. |

- `<template data-fn="icons">` — Instance-level icon repository.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `icons` | Marks the template as an icon source (value: `icons`). |
  | `data-reactive` | — | `boolean` | Re-parses the icons when the template mutates. |

  - `<*>` — One icon element.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `data-key` | ✓ | `string` | Icon key referenced by `$icons`. |

- `<template data-fn="template">` — Deferred content template mounted by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `template` | Marks the template for deferred mounting (value: `template`). |
  | `data-reactive` | — | `boolean` | Re-parses the template when it mutates. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Enter` / `Space` | Activates the toggle. | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-label="${this.getAriaLabel()}"`, `aria-pressed="${this.isActive}"` | Toggle button with a composed `aria-label` (base label, value, active suffix — or the switch-to label in toggle mode) and `aria-pressed` reflecting the active state. |

> The button is a real `button` with `aria-pressed`; the label announces the current action in toggle mode.

## Notes

- Configuration is stored under the `__Z_THEME__` localStorage key as a group → value map.
- Non-`mode` groups replace any existing class sharing the value's two-segment prefix (e.g. `theme-*`) on `<html>`.
- Button content comes from the shared deferred `template` child.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
