# Dialog (`<z-dialog>`)

> Modal dialog with a backdrop overlay, centered/contained/full presentations, focus management, and stacked overlays.

- **Kind:** hwc
- **Category:** overlays
- **Inherits:** `DialogMixin`, `Hwc`, `Base`

## Attributes

### Inherited from `DialogMixin`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `open` | `boolean` | `false` | `DialogMixin` | Opens the dialog on first render and stays in sync with `show()` and `hide()`. |
| `center` | `boolean` | `false` | `DialogMixin` | Vertically centers the panel within the overlay. |
| `container` | `boolean` | `false` | `DialogMixin` | Adds `z-modal-container` to the overlay for a contained presentation. |
| `full` | `boolean` | `false` | `DialogMixin` | Adds `z-modal-full` to the overlay for a full-screen presentation. |
| `stack` | `boolean` | `false` | `DialogMixin` | Keeps other open dialogs open; without it, showing this dialog hides them. Stacked overlays receive increasing z-index. |
| `inline` | `boolean` | `false` | `DialogMixin` | Keeps the component in its original DOM position instead of teleporting it to `document.body`. |
| `no-bg-close` | `boolean` | `false` | `DialogMixin` | Disables closing when the overlay background is clicked. |
| `no-esc-close` | `boolean` | `false` | `DialogMixin` | Disables closing with the Esc key. |
| `unmount` | `boolean` | `false` | `DialogMixin` | Removes the rendered DOM after the close transition; the next show mounts it again. |
| `dialog-role` | `'dialog' \| 'alertdialog'` | `'dialog'` | `DialogMixin` | ARIA role of the panel: `dialog` or `alertdialog`. |
| `aria-label` | `string` | `''` | `DialogMixin` | Accessible name for the panel when no `aria-labelledby` is set. |
| `aria-labelledby` | `string` | `''` | `DialogMixin` | Id of the element that names the panel; takes precedence over `aria-label`. |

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

Default `cls` target: `dialog`. Default `stl` target: `dialog`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `dialog` | `z-modal-dialog` | ✓ | ✓ | The dialog panel inside the overlay (default `z-modal-dialog`); the default `cls`/`stl` target. |
| `overlay` | `z-modal` | ✓ | ✓ | The fixed backdrop covering the viewport (default `z-modal`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-modal-dialog-border-color` | `var(--z-border)` | `.z-modal-dialog` | `border-color` | Border base color, mixed with transparency using `--z-modal-dialog-border-color-o`. |
| `--z-modal-dialog-border-color-o` | `var(--z-border-o)` | `.z-modal-dialog` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-modal-dialog-border-width` | `1px` | `.z-modal-dialog` | `border-width` | Border width of the panel. |
| `--z-modal-dialog-transform` | `scale(0.96)` | `.z-modal-dialog` | `transform` | Initial transform of the closed panel (animated to identity on open). |
| `--z-modal-dialog-transition` | `0.12s cubic-bezier(0.16, 1, 0.3, 1)` | `.z-modal-dialog` | `transition` | Transition timing of the panel opacity/transform. |
| `--z-modal-dialog-width` | `32rem` | `.z-modal-dialog` | `width` | Width of the dialog panel (max 100% of the overlay). |
| `--z-modal-overlay-bg` | `#000` | `.z-modal` | `background-color` | Backdrop base color, mixed with transparency using `--z-modal-overlay-bg-o`. |
| `--z-modal-overlay-bg-o` | `80%` | `.z-modal` | `background-color` | Backdrop opacity percentage used in the background mix. |
| `--z-modal-overlay-blur` | `var(--z-global-blur)` | `.z-modal` | `-webkit-backdrop-filter`, `backdrop-filter` | Backdrop blur radius used by `.z-modal-blur`. |
| `--z-modal-padding` | `1rem` | `.z-modal` | `padding`, `padding-top` | Base padding shared by the overlay and panel sections. |
| `--z-modal-padding-body` | `var(--z-modal-padding)` | `.z-modal` | `padding` | Padding of the body section. |
| `--z-modal-padding-bottom-scrollable` | `0` | `.z-modal` | `padding-bottom` | Bottom padding of a scrollable body directly after the header. |
| `--z-modal-padding-footer` | `var(--z-modal-padding)` | `.z-modal` | `padding` | Padding of the footer section. |
| `--z-modal-padding-header` | `var(--z-modal-padding)` | `.z-modal` | `padding` | Padding of the header section. |
| `--z-modal-padding-top-after-header` | `0` | `.z-modal` | `padding-top` | Top padding of a footer that follows a header (no body between). |
| `--z-modal-padding-top-after-scrollable` | `var(--z-modal-padding)` | `.z-modal` | `padding-top` | Top padding of a footer directly after a scrollable body. |
| `--z-modal-padding-top-between` | `0` | `.z-modal` | `padding-top` | Top padding of a section directly following another section. |
| `--z-modal-radius` | `var(--z-global-radius)` | `.z-modal` | `border-radius` | Corner radius of the dialog panel. |
| `--z-modal-title-line-height` | `1` | `.z-modal-title` | `line-height` | Line height of the dialog title. |
| `--z-modal-title-size` | `1.125rem` | `.z-modal-title` | `font-size` | Font size of the dialog title. |
| `--z-modal-title-tracking` | `-0.025em` | `.z-modal-title` | `letter-spacing` | Letter spacing of the dialog title. |
| `--z-modal-title-weight` | `600` | `.z-modal-title` | `font-weight` | Font weight of the dialog title. |
| `--z-modal-transition` | `opacity 0.12s cubic-bezier(0.16, 1, 0.3, 1)` | `.z-modal` | `transition` | Transition of the overlay opacity. |
| `--z-modal-z-index` | `1010` | `.z-modal` | `z-index` | Stacking order of the overlay. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-dialog:before-hide` | ✓ | — | Fires before closing; call `preventDefault()` to abort. |
| `z-dialog:before-show` | ✓ | — | Fires before opening; call `preventDefault()` to abort. |
| `z-dialog:destroy` | — | — | Fires when the mounted DOM is removed, via `unmount` or `destroy()`. |
| `z-dialog:hidden` | — | — | Fires after the close transition completes and focus is restored to the opener. |
| `z-dialog:hide` | — | — | Fires when the dialog starts closing. |
| `z-dialog:mount` | — | — | Fires once when the dialog DOM is first mounted. |
| `z-dialog:show` | — | — | Fires when the dialog starts opening, before the transition completes. |
| `z-dialog:shown` | — | — | Fires after the open transition completes. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `destroy()` | `removeHost?: boolean = false` | `Promise<void>` | Closes and unmounts the dialog DOM; optionally removes the host element as well. |
| `hide()` | — | `Promise<void>` | Closes the dialog and restores focus to the opener. |
| `show()` | `trigger?: HTMLElement \| null` | `Promise<void>` | Opens the dialog; the trigger element receives focus back on close. |
| `toggle()` | `trigger?: HTMLElement \| null` | `Promise<void>` | Opens the dialog if closed, otherwise closes it. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-close` | — | `external-trigger` | `trigger` | Clicking the element closes the dialog matched by the selector (usually `#id`). |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-open` | — | `external-trigger` | `trigger` | Clicking the element opens the dialog matched by the selector without toggling. |
| `data-part` | `dialog`, `overlay` | `descendant` | `marker` | Marks the overlay and panel in adopted server-rendered DOM: `data-part="overlay"` and `data-part="dialog"`. |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |
| `data-toggle` | — | `external-trigger` | `trigger` | Clicking the element toggles the dialog matched by the selector (usually `#id`). |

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
| `.z-modal` | `root` | `z-dialog` | Overlay root: fixed, scrollable backdrop with the dimmed background. |
| `.z-modal-blur` | `modifier` | `.z-modal` | Applies a backdrop blur to the overlay. |
| `.z-modal-body` | `element` | `.z-modal` | Panel body section with its own padding. |
| `.z-modal-container` | `element` | `.z-modal` | Contained presentation: widens the panel to a large fixed width. |
| `.z-modal-dialog` | `state` | `.z-modal` | The dialog panel: centered, bordered, rounded card that scales/fades in. |
| `.z-modal-footer` | `element` | `.z-modal` | Panel footer section with its own padding. |
| `.z-modal-full` | `element` | `.z-modal` | Full-screen presentation: no overlay padding, panel fills the viewport. |
| `.z-modal-header` | `element` | `.z-modal` | Panel header section with its own padding. |
| `.z-modal-page` | `element` | `.z-modal` | Applied to the page root to clip page scroll while the dialog is open. |
| `.z-modal-title` | `element` | `.z-modal` | Dialog title typography (size, weight, tracking). |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `dialog` | `aria-label="${ifDefined(aria.ariaLabel)}"`, `aria-labelledby="${ifDefined(aria.labelledBy)}"`, `aria-modal="true"`, `role="${aria.role}"` | Dialog panel: `aria-modal="true"` with the configured `dialog`/`alertdialog` role, named via `aria-label` or `aria-labelledby`. |
| `overlay` | — | Backdrop wrapper; no ARIA attributes of its own. |

> The panel is `aria-modal="true"` with the configured `dialog`/`alertdialog` role; focus moves into the panel on open and back to the opener on close.

> Structure panel content with `.z-modal-header`, `.z-modal-body`, and `.z-modal-footer`; give the dialog an accessible name via `aria-label` or `aria-labelledby`.

## Notes

- Content placed inside the host is adopted into the panel; an existing `.z-modal-dialog` structure is preserved.
- The overlay teleports to `document.body` unless `inline` is set; `stack` allows several dialogs open at once with rising z-index.
- Add `.z-overflow-auto` to a body section to make it scrollable within the panel.

## Guides

- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)

## Related

- [Drawer](https://next.0build.dev/docs/components/drawer.md)
- [Drop](https://next.0build.dev/docs/components/drop.md)
- [Lightbox](https://next.0build.dev/docs/components/lightbox.md)
