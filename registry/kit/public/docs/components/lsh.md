# Theme Toggle (`<z-lsh>`)

> Button that applies a theme/group value as a class on the document root, persisted in localStorage and synced across instances.

- **Kind:** hwc
- **Category:** navigation
- **Inherits:** `Hwc`, `Base`

## Examples

### Usage

The LSH (Local Storage Head) component provides an easy way to manage theme switching and style preferences. It stores selections in `localStorage` under the key `__Z_THEME__` and applies them as classes to the `<html>` element.

```html
<script>
  const htmlElement = document.documentElement;

  const __Z_THEME__ = JSON.parse(localStorage.getItem("__Z_THEME__") || "{}");

  if (
    __Z_THEME__.mode === "dark" ||
    (!__Z_THEME__.mode &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    htmlElement.classList.add("dark");
  } else {
    htmlElement.classList.remove("dark");
  }

  /* below is just an example, feel free to implement your own */
  htmlElement.classList.add(__Z_THEME__.layout || "z-layout-small");
  htmlElement.classList.add(__Z_THEME__.ff || "z-ff-a");
</script>
```

```html
<!doctype html>
<html lang="en">
  <head>
    <!-- ... -->
  </head>
  <body class="bg color" style="--bg: var(--z-bg); --color: var(--z-bg-f)">
    <!-- ... -->
  </body>
</html>
```

### Theme toggle

Enable toggle mode to create a button that switches between light and dark modes.

```html
<style>
  @layer base {
    .dark\:display-hidden:where(.dark, .dark *) {
      display: none;
    }

    .dark\:display-inline-block:where(.dark, .dark *) {
      display: inline-block;
    }

    .dark-slide-icon {
      transition:
        transform 0.3s ease,
        opacity 0.3s ease,
        visibility 0.3s ease;
      overflow: hidden;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }

    .dark-slide-sun {
      transform: translate(-50%, -100%);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .dark-slide-moon {
      transform: translate(-50%, 0);
      opacity: 1;
      visibility: visible;
    }

    .dark\:dark-slide-moon:where(.dark, .dark *) {
      transform: translate(-50%, 100%);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .dark\:dark-slide-sun:where(.dark, .dark *) {
      transform: translate(-50%, 0);
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }
  }
</style>

<z-lsh
  class="size"
  style="--size: 8"
  toggle
  group="mode"
  cls="z-button z-button-icon z-button-secondary z-button-small relative"
>
  <template data-fn="template">
    <z-icon
      class="dark-slide-icon dark-slide-moon dark:dark-slide-moon"
      icon="moon"
    >
    </z-icon>
    <z-icon
      class="dark-slide-icon dark-slide-sun dark:dark-slide-sun"
      icon="sun"
    >
    </z-icon>
  </template>
</z-lsh>
```

### Configuration groups

Configure multiple independent preference groups beyond light/dark mode using distinct `group` attributes.

```html
<z-lsh group="mode" value="light">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<z-lsh group="mode" value="dark">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
```

```css
@layer theme {
  .z-density-compact {
    --z-interactive-padding-block-multiplier: 0.35;
    --z-interactive-padding-inline-multiplier: 0.75;
  }
  
  .z-density-comfortable {
    /* Assumes your default root multipliers are used here */
  }
  
  .z-density-spacious {
    --z-interactive-padding-block-multiplier: 1;
    --z-interactive-padding-inline-multiplier: 1.75;
  }
}
```

```html
<z-lsh group="density" value="z-density-compact">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<z-lsh group="density" value="z-density-comfortable">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<z-lsh group="density" value="z-density-spacious">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
```

```html
<!-- Themes -->
<z-lsh group="theme" value="z-theme-blue">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
<z-lsh group="theme" value="z-theme-red">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
<z-lsh group="theme" value="z-theme-green">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<!-- Font sizes -->
<z-lsh group="font" value="z-font-small">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
<z-lsh group="font" value="z-font-medium">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
<z-lsh group="font" value="z-font-large">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<!-- Radii -->
<z-lsh group="corners" value="z-radius-sharp">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<z-lsh group="corners" value="z-radius-rounded">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>

<z-lsh group="corners" value="z-radius-pill">
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
```

### Prevent auto-update

By default, all instances sync when one changes. Use `prevent-autoupdate` to create standalone buttons.

```html
<z-lsh group="mode" value="dark" prevent-autoupdate>
  <template data-fn="template">
    <!-- -->
  </template>
</z-lsh>
```

### Programmatic control

Listen to events to respond to theme changes.

```html
<z-lsh id="theme-toggle" toggle group="mode" cls="z-button z-button-default z-button-sm">
  <template data-fn="template">
    <span>Toggle theme</span>
  </template>
</z-lsh>

<script>
  const toggle = document.getElementById("theme-toggle");

  // Before change (cancelable)
  toggle.addEventListener("z-lsh:before-change", (e) => {
    console.log("About to change:", e.detail);
    // e.preventDefault(); // Cancel the change
  });

  // After change
  toggle.addEventListener("z-lsh:change", (e) => {
    console.log("Changed:", e.detail);
    // e.detail.group - The configuration group
    // e.detail.value - The new value
    // e.detail.previousValue - The old value
    // e.detail.config - Complete configuration object
  });
</script>
```

### Local storage structure

The component stores configuration in localStorage under the key `__Z_THEME__`.

```html
{
  "mode": "dark",
  "color": "z-theme-blue",
  "font": "z-font-medium"
}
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
| `template` | `string` | `''` | `Hwc` | Selector or id of an external element or `<template>` whose inner content is cloned in place of an inline `template[data-fn="template"]` child. |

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

- [Introduction](https://next.0build.dev/docs/guides/introduction.md)
- [Theming](https://next.0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
- [Gradients](https://next.0build.dev/docs/guides/gradients.md)
