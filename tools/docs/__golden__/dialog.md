# Dialog (`<z-dialog>`)

> Modal dialog with a backdrop overlay, centered/contained/full presentations, focus management, and stacked overlays.

- **Kind:** hwc
- **Category:** overlays
- **Inherits:** `DialogMixin`, `Hwc`, `Base`

## Examples

### Confirm Dialog

Panel content lives in `<template data-fn="template">` and is adopted into the dialog panel. `data-toggle="#id"` opens it; `data-close="#id"` closes it. The title is auto-linked via `aria-labelledby` when no label is set.

```html
<button type="button" class="z-button z-button-primary" data-toggle="#dlg-basic">Open dialog</button>

<z-dialog id="dlg-basic">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Confirm action</h3>
    </div>
    <div class="z-modal-body">Apply these changes to the live site?</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-basic">Cancel</button>
      <button type="button" class="z-button z-button-primary" data-close="#dlg-basic">Apply</button>
    </div>
  </template>
</z-dialog>
```

> **Note:** Focus moves into the panel on open and back to the opener on close. Esc and backdrop clicks close it unless `no-esc-close` / `no-bg-close` are set.

### Centered, Contained, Full

`center` vertically centers the panel, `container` widens the overlay to a large contained width, and `full` fills the viewport. All three keep the same backdrop, focus trap, and Esc behavior.

```html
<div class="display-flex gap-2">
  <button type="button" class="z-button" data-toggle="#dlg-center">Centered</button>
  <button type="button" class="z-button" data-toggle="#dlg-container">Contained</button>
  <button type="button" class="z-button" data-toggle="#dlg-full">Full screen</button>
</div>

<z-dialog id="dlg-center" center aria-label="Centered dialog">
  <template data-fn="template">
    <div class="z-modal-body">The center attribute vertically centers the panel within the overlay.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-center">Close</button>
    </div>
  </template>
</z-dialog>

<z-dialog id="dlg-container" container aria-label="Contained dialog">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Contained</h3>
    </div>
    <div class="z-modal-body">The container attribute widens the overlay to a large fixed width instead of the default panel size.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-container">Close</button>
    </div>
  </template>
</z-dialog>

<z-dialog id="dlg-full" full aria-label="Full screen dialog">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Full screen</h3>
    </div>
    <div class="z-modal-body">The full attribute removes the overlay padding and lets the panel fill the viewport.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-full">Close</button>
    </div>
  </template>
</z-dialog>
```

```html
<button type="button" data-toggle="#my-dialog">Open</button>

<z-dialog id="my-dialog" center aria-label="Centered dialog">
  <template data-fn="template">
    <div class="z-modal-body">Centered panel content.</div>
  </template>
</z-dialog>
```

> **Tip:** The panel width is a CSS variable: `stl="dialog: --z-modal-dialog-width: 40rem"` resizes a single dialog without touching the others.

### Scrollable Body

Add `.z-overflow-auto` to a `.z-modal-body` section and give it a height limit. The body scrolls inside the panel; the header and footer stay put, and the padding between sections adjusts automatically.

```html
<button type="button" class="z-button z-button-primary" data-toggle="#dlg-scroll">Read the terms</button>

<z-dialog id="dlg-scroll" aria-label="Scrollable dialog">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Terms of service</h3>
    </div>
    <div class="z-modal-body z-overflow-auto" style="max-height: 12rem">
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
      <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.</p>
      <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.</p>
    </div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-scroll">Decline</button>
      <button type="button" class="z-button z-button-primary" data-close="#dlg-scroll">Accept</button>
    </div>
  </template>
</z-dialog>
```

> **Note:** Without a height limit the panel grows and the overlay itself scrolls. Use `stl="dialog: --z-modal-dialog-width: 48rem"` for wider reading content.

### Linked Dialogs (Wizard)

Any element with `data-toggle="#other-dialog"` can live inside a dialog panel. By default, showing one dialog hides the others, so a Next/Previous pair behaves like a wizard step.

```html
<button type="button" class="z-button z-button-primary" data-toggle="#dlg-step-1">Start setup</button>

<z-dialog id="dlg-step-1" aria-label="Setup step 1">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Step 1 — Profile</h3>
    </div>
    <div class="z-modal-body">Choose a display name. The next step is a separate dialog linked with data-toggle.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-step-1">Cancel</button>
      <button type="button" class="z-button z-button-primary" data-toggle="#dlg-step-2">Next</button>
    </div>
  </template>
</z-dialog>

<z-dialog id="dlg-step-2" aria-label="Setup step 2">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Step 2 — Confirm</h3>
    </div>
    <div class="z-modal-body">Opening this dialog hid step 1. Going back reopens it; focus returns to the button you clicked.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-toggle="#dlg-step-1">Previous</button>
      <button type="button" class="z-button z-button-primary" data-close="#dlg-step-2">Finish</button>
    </div>
  </template>
</z-dialog>
```

> **Tip:** Add `stack` to both dialogs if you want the previous step to stay open underneath instead of being hidden (see the stacked recipe).

### Stacked Dialogs

`stack` keeps other open dialogs open. Each newly shown overlay is stacked above the previous ones. Esc and backdrop clicks always act on the topmost dialog.

```html
<div class="display-flex gap-2">
  <button type="button" class="z-button" data-toggle="#dlg-stack-1">Open first</button>
  <button type="button" class="z-button" data-toggle="#dlg-stack-2">Open second</button>
</div>

<z-dialog id="dlg-stack-1" stack aria-label="First stacked dialog">
  <template data-fn="template">
    <div class="z-modal-body">This dialog stays open when the second one appears. Close the top one to get back here.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-stack-1">Close</button>
    </div>
  </template>
</z-dialog>

<z-dialog id="dlg-stack-2" stack center aria-label="Second stacked dialog">
  <template data-fn="template">
    <div class="z-modal-body">Stacked above the first dialog with a higher z-index. Esc closes only this one.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-stack-2">Close</button>
    </div>
  </template>
</z-dialog>
```

> **Warning:** Without `stack`, showing a dialog hides every other open dialog first. Mixed stacks (one stacked, one not) still hide the non-stacked ones.

### Explicit Close Only

`no-bg-close` ignores clicks on the overlay background and `no-esc-close` ignores the Esc key. With both set, the dialog only closes through an explicit `data-close` control or `hide()`.

```html
<button type="button" class="z-button z-button-primary" data-toggle="#dlg-explicit">Delete project</button>

<z-dialog id="dlg-explicit" no-bg-close no-esc-close aria-label="Delete project">
  <template data-fn="template">
    <div class="z-modal-header">
      <h3 class="z-modal-title">Delete this project?</h3>
    </div>
    <div class="z-modal-body">Clicking the backdrop and pressing Esc do nothing here. Choose one of the buttons to dismiss the dialog.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-explicit">Keep project</button>
      <button type="button" class="z-button z-button-danger" data-close="#dlg-explicit">Delete</button>
    </div>
  </template>
</z-dialog>
```

```html
<z-dialog id="confirm" dialog-role="alertdialog" no-bg-close no-esc-close aria-label="Confirm deletion">
  <template data-fn="template">
    <div class="z-modal-body">This cannot be undone.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#confirm">Cancel</button>
      <button type="button" class="z-button z-button-danger" data-close="#confirm">Delete</button>
    </div>
  </template>
</z-dialog>
```

> **Tip:** For destructive confirmations, combine the flags with `dialog-role="alertdialog"` so assistive technology announces the panel as an alert dialog.

### Lifecycle Events

Every dialog emits `before-show`, `show`, `shown`, `hide`, and `hidden` (plus `mount` and `destroy`). The `before-` events are cancelable: `preventDefault()` aborts the transition. The log below is demo-only markup.

```html
<button type="button" class="z-button z-button-primary" data-toggle="#dlg-events">Open and watch the log</button>

<z-dialog id="dlg-events" aria-label="Event demo">
  <template data-fn="template">
    <div class="z-modal-body">Open and close this dialog; the event names appear next to the button.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-events">Close</button>
    </div>
  </template>
</z-dialog>
```

```js
const dlg = document.querySelector('#my-dialog');

dlg.addEventListener('z-dialog:before-show', (event) => {
  if (!formIsValid()) event.preventDefault(); // abort opening
});

dlg.addEventListener('z-dialog:shown', () => {
  dlg.querySelector('input')?.focus();
});
```

> **Note:** `shown` and `hidden` fire after the CSS transition completes; `show` and `hide` fire when the transition starts. Use `shown` to focus or measure content that animates in.

### Programmatic Open & Close

Call `show(trigger)` to open and remember which element focus returns to, `hide()` to close, and `toggle()` to flip. The `open` attribute reflects the state, so setting it from markup or JS works too.

```html
<div class="display-flex gap-2">
  <button type="button" class="z-button" id="dlg-api-show">show()</button>
  <button type="button" class="z-button" id="dlg-api-hide">hide()</button>
  <button type="button" class="z-button" id="dlg-api-toggle">toggle()</button>
</div>

<z-dialog id="dlg-api" aria-label="API demo">
  <template data-fn="template">
    <div class="z-modal-body">Opened programmatically. Focus returns to whichever button opened me.</div>
    <div class="z-modal-footer display-flex gap-2">
      <button type="button" class="z-button" data-close="#dlg-api">Close</button>
    </div>
  </template>
</z-dialog>
```

```js
const dlg = document.querySelector('#my-dialog');

await dlg.show(openerButton); // focus returns to openerButton on close
await dlg.hide();
await dlg.toggle();

dlg.open = true; // attribute stays in sync with show()/hide()
await dlg.destroy(); // close + unmount; destroy(true) also removes the host
```

> **Note:** `destroy()` closes and unmounts the DOM (pass `true` to remove the host element as well). With `unmount`, the DOM is removed automatically after every close.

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

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Drawer](https://0build.dev/docs/components/drawer.md)
- [Drop](https://0build.dev/docs/components/drop.md)
- [Lightbox](https://0build.dev/docs/components/lightbox.md)
