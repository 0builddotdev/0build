# Accordion (`<z-accordion>`)

> Collapsible content panels with single or multiple open items, animated height transitions, and keyboard navigation.

- **Kind:** controller
- **Category:** layout
- **Inherits:** `Controller`, `Base`

## Examples

### Basic Accordion

Give the host the `z-accordion` class, then pair each `.z-accordion-title` trigger with a `.z-accordion-content` panel inside a list item. Add `z-open` to the item that starts open. A `.z-accordion-icon` span in the trigger holds an indicator icon that rotates with the open state.

```html
<z-accordion class="z-accordion">
  <li class="z-open">
    <button type="button" class="z-accordion-title">
      What is 0build?
      <span class="z-accordion-icon"><z-icon icon="chevron-down"></z-icon></span>
    </button>
    <div class="z-accordion-content">
      A dependency-free component kit: controllers, hybrid web components, and a CSS layer.
    </div>
  </li>
  <li>
    <button type="button" class="z-accordion-title">
      How do I install it?
      <span class="z-accordion-icon"><z-icon icon="chevron-down"></z-icon></span>
    </button>
    <div class="z-accordion-content">
      Load the core bundle, then the packs you need. No build step is required.
    </div>
  </li>
  <li>
    <button type="button" class="z-accordion-title">
      Does it need a framework?
      <span class="z-accordion-icon"><z-icon icon="chevron-down"></z-icon></span>
    </button>
    <div class="z-accordion-content">
      No. Components are plain custom elements and work in any stack.
    </div>
  </li>
</z-accordion>
```

> **Tip:** Only one panel stays open at a time; set `multiple` to allow several.

### Multiple & Non-Collapsible

`multiple` lets several panels stay open at once. Combine it with `no-collapsible` to guarantee that at least one panel is always open — the last open panel refuses to close.

```html
<z-accordion class="z-accordion" multiple no-collapsible>
  <li class="z-open">
    <button type="button" class="z-accordion-title">Shipping</button>
    <div class="z-accordion-content">Orders ship within two business days.</div>
  </li>
  <li class="z-open">
    <button type="button" class="z-accordion-title">Returns</button>
    <div class="z-accordion-content">Unopened items can be returned within 30 days.</div>
  </li>
  <li>
    <button type="button" class="z-accordion-title">Warranty</button>
    <div class="z-accordion-content">Every product carries a two-year warranty.</div>
  </li>
</z-accordion>
```

> **Note:** With `no-collapsible` and nothing open, the first enabled panel opens automatically.

### Navigation Sidebar

On a `z-nav` container the accordion detects items with sublists: the direct link or button becomes the trigger and the nested `ul` (or `.z-nav-sub`) becomes the panel. Mark parent items with `z-parent`. A `.z-nav-parent-icon` span with an icon rotates while the group is open. The sublists add `display-flow-root` so their margin-based spacing stays stable while the panels animate.

```html
<z-accordion class="z-nav z-dropdown-nav" aria-label="Documentation sidebar">
  <li class="z-parent z-open">
    <a href="#components">Components <span class="z-nav-parent-icon"><z-icon icon="chevron-down"></z-icon></span></a>
    <ul class="z-nav-sub display-flow-root">
      <li><a href="#accordion">Accordion</a></li>
      <li><a href="#button">Button</a></li>
      <li><a href="#calendar">Calendar</a></li>
    </ul>
  </li>
  <li class="z-parent">
    <a href="#guides">Guides <span class="z-nav-parent-icon"><z-icon icon="chevron-down"></z-icon></span></a>
    <ul class="z-nav-sub display-flow-root">
      <li><a href="#styling">Styling</a></li>
      <li><a href="#i18n">i18n</a></li>
    </ul>
  </li>
  <li><a href="#changelog">Changelog</a></li>
</z-accordion>
```

> **Tip:** This recipe renders in a resizable iframe so you can drag the viewport and watch the sidebar adapt.

### Remote Controls

Any element inside the component with `data-accordion-item` becomes a control. The value is a command (`open-all`, `close-all`, `next`, `previous`) or a target index, `data-value`, or id to toggle.

```html
<z-accordion class="z-accordion" multiple>
  <div class="z-button-group" data-accordion-ignore>
    <button type="button" class="z-button z-button-small z-button-secondary" data-accordion-item="open-all">Open all</button>
    <button type="button" class="z-button z-button-small z-button-secondary" data-accordion-item="close-all">Close all</button>
    <button type="button" class="z-button z-button-small z-button-secondary" data-accordion-item="next">Next</button>
    <button type="button" class="z-button z-button-small z-button-secondary" data-accordion-item="previous">Previous</button>
    <button type="button" class="z-button z-button-small z-button-secondary" data-accordion-item="billing">Toggle billing</button>
  </div>
  <li>
    <button type="button" class="z-accordion-title">Profile</button>
    <div class="z-accordion-content">Name, avatar, and contact details.</div>
  </li>
  <li data-value="billing">
    <button type="button" class="z-accordion-title">Billing</button>
    <div class="z-accordion-content">Plan, payment method, and invoices.</div>
  </li>
  <li>
    <button type="button" class="z-accordion-title">Security</button>
    <div class="z-accordion-content">Password and two-factor authentication.</div>
  </li>
</z-accordion>
```

> **Warning:** Controls must live inside the component — clicks are handled on the host. Mark control wrappers with `data-accordion-ignore` so they are not detected as items.

### Initial Open State

`active` takes a comma- or space-separated list of indices, `data-value` values, or item ids. With `multiple`, several panels start open. The attribute stays in sync with the open state, so reading it tells you what is open and setting it from JS opens or closes panels.

```html
<z-accordion class="z-accordion" multiple active="billing security">
  <li>
    <button type="button" class="z-accordion-title">Profile</button>
    <div class="z-accordion-content">Name, avatar, and contact details.</div>
  </li>
  <li data-value="billing">
    <button type="button" class="z-accordion-title">Billing</button>
    <div class="z-accordion-content">Starts open via active="billing".</div>
  </li>
  <li data-value="security">
    <button type="button" class="z-accordion-title">Security</button>
    <div class="z-accordion-content">Starts open via active="security".</div>
  </li>
</z-accordion>
```

```html
<z-accordion class="z-accordion" active="1">…</z-accordion>
<z-accordion class="z-accordion" multiple active="0 2">…</z-accordion>
<z-accordion class="z-accordion" active="-1">…</z-accordion>
```

> **Note:** `active="-1"` closes all panels. The `z-open` class on an item also marks initial state, but `active` takes precedence when both are present.

### Animation Speed

`duration` sets the panel transition in milliseconds (default 150); `0` or `no-animation` shows and hides content instantly. The first accordion below animates slowly, the second not at all.

```html
<z-accordion class="z-accordion" duration="600">
  <li class="z-open">
    <button type="button" class="z-accordion-title">Slow (600 ms)</button>
    <div class="z-accordion-content">This panel takes 600 ms to open and close.</div>
  </li>
  <li>
    <button type="button" class="z-accordion-title">Second</button>
    <div class="z-accordion-content">Same slow transition.</div>
  </li>
</z-accordion>

<z-accordion class="z-accordion" no-animation>
  <li class="z-open">
    <button type="button" class="z-accordion-title">Instant</button>
    <div class="z-accordion-content">This panel appears and disappears with no transition.</div>
  </li>
  <li>
    <button type="button" class="z-accordion-title">Second</button>
    <div class="z-accordion-content">Also instant.</div>
  </li>
</z-accordion>
```

> **Note:** Panel animation is skipped automatically when the user prefers reduced motion. The transition easing is the `--z-accordion-transition` CSS variable.

### Events & Programmatic Control

`z-accordion:change` fires after any open-state change with `activeIndices` and the affected item. `before-show`/`before-hide` are cancelable. The methods `open`, `close`, `toggle`, `openAll`, and `closeAll` accept an index, `data-value`, or id; the log and buttons below are demo-only markup.

```html
<div class="display-flex gap-2">
  <button type="button" class="z-button z-button-small" id="acc-open">open('billing')</button>
  <button type="button" class="z-button z-button-small" id="acc-toggle">toggle(0)</button>
  <button type="button" class="z-button z-button-small" id="acc-close-all">closeAll()</button>
</div>

<z-accordion class="z-accordion" id="acc-api" multiple>
  <li>
    <button type="button" class="z-accordion-title">Profile</button>
    <div class="z-accordion-content">Name, avatar, and contact details.</div>
  </li>
  <li data-value="billing">
    <button type="button" class="z-accordion-title">Billing</button>
    <div class="z-accordion-content">Plan, payment method, and invoices.</div>
  </li>
</z-accordion>
```

```js
const acc = document.querySelector('#settings');

await acc.open('billing'); // index, data-value, or id
await acc.close(0);
await acc.toggle(1);
await acc.openAll(); // with multiple off, opens only the first enabled panel
await acc.closeAll();
acc.activeIndices(); // [0, 2]
acc.refresh(); // after adding/removing items

acc.addEventListener('z-accordion:before-show', (event) => {
  if (isLocked(event.detail.item)) event.preventDefault();
});
```

> **Note:** `activeIndices()` returns the open indices; `refresh()` re-scans the DOM after you add or remove items. `closeAll()` keeps one panel open when `no-collapsible` is set.

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | — | Allows several panels to stay open at once; otherwise opening one closes the others. |
| `no-collapsible` | `boolean` | `false` | — | Keeps at least one panel open: the last open panel cannot be closed, and the first enabled panel opens automatically. |
| `active` | `string` | — | — | Open panels as a comma- or space-separated list of indices, values, or ids; `-1` closes all. Kept in sync with the open state. |
| `duration` | `number` | `150` | — | Panel transition duration in milliseconds; `0` disables animation. |
| `no-animation` | `boolean` | `false` | — | Skips panel transitions entirely, showing and hiding content instantly. |
| `targets` | `string` | `''` | — | CSS selector for item elements within the container, replacing the default item detection. |
| `trigger` | `string` | `''` | — | CSS selector for the clickable trigger within each item, replacing `.z-accordion-title` detection. |
| `content` | `string` | `''` | — | CSS selector for the collapsible panel within each item, replacing `.z-accordion-content` detection. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `open`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `open` | `z-open` | ✓ | — | Class applied to open items; the default `cls` target for this component. |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-accordion-border` | `var(--z-border)` | `.z-accordion` | `border-color` | Border color of the accordion items. |
| `--z-accordion-border-o` | `var(--z-border-o)` | `.z-accordion` | `border-color` | Opacity applied to the item border color. |
| `--z-accordion-border-style` | `solid` | `.z-accordion > li, .z-accordion > div` | `border-style` | Border style of each item. |
| `--z-accordion-border-w` | `0 0 1px 0` | `.z-accordion > li, .z-accordion > div` | `border-width` | Border widths per side of each item; the default draws only a bottom hairline. |
| `--z-accordion-transition` | `150ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-accordion` | `transition` | Transition timing used for the accordion's animated state changes. |
| `--z-disabled-opacity` | `0.5` | `.z-accordion > .z-disabled > .z-accordion-title, .z-accordion-title.z-disabled, .z-accordion-title:disabled` | `opacity` | Opacity of disabled triggers. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-accordion:before-hide` | ✓ | `{ index: number; item: HTMLElement; trigger: HTMLElement; content: HTMLElement; value: string }` | Fires before a panel closes; `preventDefault()` cancels the change. |
| `z-accordion:before-show` | ✓ | `{ index: number; item: HTMLElement; trigger: HTMLElement; content: HTMLElement; value: string }` | Fires before a panel opens; `preventDefault()` cancels the change. |
| `z-accordion:change` | — | `{ activeIndices: number[]; index: number; open: boolean; item: HTMLElement \| null; trigger: HTMLElement \| null; content: HTMLElement \| null; value: string \| null }` | Fires after any open-state change; detail carries the active indices and the primarily affected item. |
| `z-accordion:hidden` | — | `{ index: number; item: HTMLElement; trigger: HTMLElement; content: HTMLElement; value: string }` | Fires after a panel's close transition completes. |
| `z-accordion:hide` | — | `{ index: number; item: HTMLElement; trigger: HTMLElement; content: HTMLElement; value: string }` | Fires when a panel starts closing. |
| `z-accordion:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |
| `z-accordion:show` | — | `{ index: number; item: HTMLElement; trigger: HTMLElement; content: HTMLElement; value: string }` | Fires when a panel starts opening. |
| `z-accordion:shown` | — | `{ index: number; item: HTMLElement; trigger: HTMLElement; content: HTMLElement; value: string }` | Fires after a panel's open transition completes. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `activeIndices()` | — | `number[]` | Returns the indices of open panels, sorted ascending. |
| `close()` | `target: number \| string`, `animate?: boolean = true` | `Promise<boolean>` | Closes the given panel; refuses to close the last one when `no-collapsible` is set. |
| `closeAll()` | `animate?: boolean = true` | `Promise<boolean>` | Closes all panels, keeping one open when `no-collapsible` is set. |
| `open()` | `target: number \| string`, `animate?: boolean = true` | `Promise<boolean>` | Opens the panel at the given index, value, or id; resolves `true` when open. |
| `openAll()` | `animate?: boolean = true` | `Promise<boolean>` | Opens every enabled panel; with `multiple` off, opens only the first enabled one. |
| `refresh()` | — | `void` | Re-scans the DOM and rebinds listeners after items change. |
| `toggle()` | `target: number \| string`, `animate?: boolean = true` | `Promise<boolean>` | Opens the given panel if closed, otherwise closes it. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-accordion-ignore` | — | `descendant` | `config` | Excludes the element from item detection. |
| `data-accordion-item` | `close-all`, `next`, `open-all`, `previous` | `descendant` | `trigger` | Turns the element into an accordion control: `open-all`, `close-all`, `next`, `previous`, or a target index, value, or id to toggle. |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |
| `data-part` | `list` | `descendant` | `marker` | Marks the list container (`list`) when the host itself is not the accordion list. |
| `data-value` | — | `descendant` | `read-only` | Identifies the item for `active` and toggle targets; falls back to the item id or index. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-accordion` | `root` | `z-accordion` | Root list container. |
| `.z-accordion-content` | `element` | `.z-accordion` | Collapsible panel associated with a trigger. |
| `.z-accordion-icon` | `element` | `.z-accordion` | Indicator icon in the trigger, styled to reflect the open state. |
| `.z-accordion-title` | `element` | `.z-accordion` | Clickable trigger that toggles its panel. |
| `.z-open` | `state` | `.z-accordion` | State class on open items. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowDown` / `ArrowUp` | Move focus to the next / previous enabled trigger, wrapping at the ends. | Focus is on a trigger |
| `Home` / `End` | Move focus to the first / last enabled trigger. | Focus is on a trigger |
| ` ` | Toggle the focused panel when the trigger is not a native button. | Focus is on a non-button trigger |
| `Enter` | Toggle the focused panel when the trigger is neither a button nor a link. | Focus is on a non-button, non-link trigger |

## Accessibility

> Triggers receive `aria-expanded` and `aria-controls`; panels receive `role="region"` and `aria-labelledby` unless they are lists or already carry a role.

> With `no-collapsible`, the last open trigger is marked `aria-disabled` because it cannot be closed.

## Notes

- Items are detected from direct children with a `.z-accordion-title` trigger and a `.z-accordion-content` panel; nav lists (`.z-nav`) use links and sublists instead.
- Panel animation is skipped when the user prefers reduced motion.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
