# Icon (`<z-icon>`)

> Renders a Lucide icon as inline SVG with sizing, coloring, and accessible labeling.

- **Kind:** hwc
- **Category:** media
- **Inherits:** `Hwc`, `Base`

## Examples

### Usage

Once everything is configured, you may now use the `<z-icon>` tag and place any icon you like, for example.

```html
<z-icon class="size" style="--size: 4" icon="smile"></z-icon>
```

### Preventing layout shift

When loading Web Components, there may be a brief delay before the content is fully rendered. This can result in a flash of unstyled content or unprocessed templates.

```html
<div class="size" style="--size: 4">
  <z-icon icon="smile"></z-icon>
</div>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `icon` | `string` | `''` | — | Lucide icon name in kebab-case (e.g. `chevron-down`); resolved against the Lucide icon set. |
| `label` | `string` | `''` | — | Accessible label; renders the icon as `role="img"` with `aria-label` unless `decorative` or `role` override it. |
| `decorative` | `boolean` | `false` | — | Marks the icon decorative: `aria-hidden="true"`, no role or label. |
| `role` | `string` | `''` | — | Explicit ARIA role for the SVG (defaults to `img` when a label is present). |
| `stroke-width` | `string` | `'2'` | — | SVG stroke width (default `2`). |
| `height` | `string` | `'16'` | — | SVG height in pixels (default `16`); overridden by `size`. |
| `width` | `string` | `'16'` | — | SVG width in pixels (default `16`); overridden by `size`. |
| `size` | `string \| undefined` | — | — | Sets both width and height at once. |
| `color` | `string` | `''` | — | CSS color applied to the SVG (stroke inherits `currentColor`). |
| `fill` | `string` | `'none'` | — | SVG fill (default `none`). |

### Inherited from `Hwc`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `i18n` | `string` | `''` | `Hwc` | Per-instance text overrides as `key: text` pairs, merged over the global `z-i18n` script and the built-in defaults. |
| `floating` | `string` | `''` | `Hwc` | Floating UI placement options (for example `offset` and `shiftPadding`) parsed as `key: value` pairs. |
| `force-prevent-rerender` | `boolean` | `false` | `Hwc` | Skips re-rendering after the first render; an existing `data-host-inner` child is adopted as the rendered DOM. |
| `template` | `string` | `''` | `Hwc` | Selector or id of an external element or `<template>` whose inner content is cloned in place of an inline `template[data-fn="template"]` child. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `svg`. Default `stl` target: `svg`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `svg` | — | ✓ | — | The generated SVG element; the default `cls`/`stl` target. |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-icon-image-size` | `1.25rem` | `.z-icon-image` | `height`, `width` | Size of image-style icons. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `label` | `` | Accessible label override; takes precedence over the `label` attribute. |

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

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-icon` | `root` | `z-icon` | Root class applied to the host. |
| `.z-icon-image` | `element` | `.z-icon` | Image-style icon presentation. |
| `.z-svg` | `element` | `.z-icon` | Base class for inline SVG sizing/alignment. |

## Accessibility

> Without a label, role, or `decorative`, the SVG carries no ARIA attributes; set `label` for meaningful icons and `decorative` for purely visual ones.

> The generated SVG carries `data-icon`/`data-lucide` with the icon name.

## Notes

- Unknown icon names log a warning and render nothing.
- Instance icons can also be provided through the shared `icons` template repository used by other components.

## Guides

- [Introduction](https://0build.dev/docs/guides/introduction.md)
- [Theming](https://0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
- [Utilities](https://0build.dev/docs/guides/utilities.md)
- [Runtime](https://0build.dev/docs/guides/runtime.md)
- [Gradients](https://0build.dev/docs/guides/gradients.md)
- [Tailwind CSS](https://0build.dev/docs/guides/tailwind.md)
