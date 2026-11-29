# Switcher (`<z-switcher>`)

> Tabbed content switcher with a sliding indicator, keyboard navigation, collapsible and manual modes, and animated panel transitions.

- **Kind:** controller
- **Category:** navigation
- **Inherits:** `Controller`, `Base`

## Examples

### Basic Switcher

Place a `.z-tab` list and a `.z-switcher` panel container inside `z-switcher`. Each panel matches the tab at the same index; mark the starting tab `.z-active`. The switcher wires up clicks, keyboard navigation, and the sliding indicator.

```html
<z-switcher>
  <ul class="z-tab">
    <li class="z-active"><button type="button">Overview</button></li>
    <li><button type="button">Specs</button></li>
    <li><button type="button">Reviews</button></li>
  </ul>
  <div class="z-switcher">
    <div>A short overview of the product.</div>
    <div>Technical specifications and dimensions.</div>
    <div>What customers are saying.</div>
  </div>
</z-switcher>
```

> **Tip:** Arrow keys move between tabs, Home/End jump to the ends, and Enter/Space activate. Set `manual` to require explicit activation.

### Pill Tabs

Swap `.z-tab` for `.z-tab-alt` to get a rounded pill track. The active item is a raised pill, and the switcher's indicator slides behind it.

```html
<z-switcher>
  <ul class="z-tab-alt">
    <li class="z-active"><button type="button">Monthly</button></li>
    <li><button type="button">Yearly</button></li>
  </ul>
  <div class="z-switcher">
    <div>Billed every month.</div>
    <div>Billed once a year.</div>
  </div>
</z-switcher>
```

### Vertical Tabs & Media

`.z-tab-left` (or `.z-tab-right`) stacks the tabs vertically with a side bar. `media` keeps the side layout only while the query matches — here `md` (48rem); below it the tabs fall back to a horizontal row. Lay the tablist and panels out side by side with your own grid.

```html
<z-switcher media="md">
  <ul class="z-tab z-tab-left">
    <li class="z-active"><button type="button">Profile</button></li>
    <li><button type="button">Security</button></li>
    <li><button type="button">Billing</button></li>
  </ul>
  <div class="z-switcher">
    <div>Profile settings.</div>
    <div>Security settings.</div>
    <div>Billing settings.</div>
  </div>
</z-switcher>
```

> **Tip:** Set `orientation` to override the inferred keyboard direction, `collapsible` to allow closing the active tab, and `no-indicator` to disable the sliding bar.

### Remote Controls & Events

Any descendant with `data-switcher-item` becomes a remote control: an index, a `data-value`, a matching href, or `next`/`previous` to step through enabled tabs. `z-switcher:change` fires after every switch; `before-change` is cancelable. The log below is demo-only markup.

```html
<z-switcher id="sw-remote">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active"><a href="#">First</a></li>
    <li><a href="#">Second</a></li>
    <li><a href="#">Third</a></li>
  </ul>
  <div class="z-switcher">
    <div>First panel. <a href="#" data-switcher-item="2">Jump to third</a></div>
    <div>Second panel. <a href="#" data-switcher-item="next">Next item</a></div>
    <div>Third panel. <a href="#" data-switcher-item="previous">Previous item</a></div>
  </div>
</z-switcher>
```

```js
const sw = document.querySelector('#tabs');

sw.show(2); // index
sw.show('billing'); // data-value or matching href
sw.show('next'); // wraps over enabled tabs
sw.index(); // active index, -1 when collapsed
sw.refresh(); // after DOM changes

sw.addEventListener('z-switcher:before-change', (event) => {
  if (hasUnsavedChanges()) event.preventDefault(); // cancel the switch
});
```

> **Note:** `show(target)` accepts the same targets as the remote controls; `index()` returns the active index (`-1` when collapsed); `refresh()` re-scans after DOM changes.

### External & Multiple Containers

By default panels come from a `.z-switcher` container inside the host or the next `.z-switcher` sibling. `connect` takes a CSS selector matched against the whole document — every matching container switches in sync, so one tablist can drive several panel groups.

```html
<z-switcher connect=".switcher-panels">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active"><a href="#">One</a></li>
    <li><a href="#">Two</a></li>
    <li><a href="#">Three</a></li>
  </ul>
</z-switcher>

<h4 class="z-h4">Container 1</h4>
<div class="z-switcher switcher-panels">
  <div>First item, container 1.</div>
  <div>Second item, container 1.</div>
  <div>Third item, container 1.</div>
</div>

<h4 class="z-h4">Container 2</h4>
<div class="z-switcher switcher-panels">
  <div>First item, container 2.</div>
  <div>Second item, container 2.</div>
  <div>Third item, container 2.</div>
</div>
```

```html
<z-switcher connect="#panels">
  <ul class="z-tab">…</ul>
</z-switcher>

<ul id="panels" class="z-switcher">
  <li>Panel one</li>
  <li>Panel two</li>
</ul>
```

> **Note:** `no-connect` disables panel switching entirely: the tablist still manages active state and keyboard focus, which is useful for pure navigation tablists.

### Panel Animations

`animation` applies an animation preset to the panel becoming active: `fade`, `scale`, `slide`, or directional slides like `slide-left-medium`. A comma-separated pair uses the first class when moving forward and the second when moving backward. `duration` sets the length in milliseconds.

```html
<z-switcher animation="fade" duration="300">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active"><a href="#">Fade</a></li>
    <li><a href="#">Second</a></li>
    <li><a href="#">Third</a></li>
  </ul>
  <div class="z-switcher">
    <div>The incoming panel fades in over 300 ms.</div>
    <div>Second panel.</div>
    <div>Third panel.</div>
  </div>
</z-switcher>

<z-switcher animation="slide-left-medium, slide-right-medium">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active"><a href="#">Slide</a></li>
    <li><a href="#">Second</a></li>
    <li><a href="#">Third</a></li>
  </ul>
  <div class="z-switcher">
    <div>Slides left when moving forward, right when moving back.</div>
    <div>Second panel.</div>
    <div>Third panel.</div>
  </div>
</z-switcher>
```

```html
<z-switcher animation="fade" duration="300">…</z-switcher>
<z-switcher animation="slide-left-medium, slide-right-medium">…</z-switcher>
```

> **Note:** Presets resolve to the `z-animation-*` classes; a full class name works too. Animations are skipped when the user prefers reduced motion.

### Buttons, Subnav & Nav Tablists

The tablist is the first `.z-tab`, `.z-tab-alt`, `.z-subnav`, or `.z-nav` child (or an element with `role="tablist"` / `data-part="tablist"`), else the first layout child. Its direct links or buttons become tabs — so a button group works without any extra selector option. Nav tablists are treated as vertical for keyboard navigation.

```html
<z-switcher>
  <div class="z-button-group">
    <button type="button" class="z-button z-button-small">Day</button>
    <button type="button" class="z-button z-button-small">Week</button>
    <button type="button" class="z-button z-button-small">Month</button>
  </div>
  <div class="z-switcher">
    <div>Daily view.</div>
    <div>Weekly view.</div>
    <div>Monthly view.</div>
  </div>
</z-switcher>

<z-switcher>
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active"><a href="#">Popular</a></li>
    <li><a href="#">Recent</a></li>
  </ul>
  <div class="z-switcher">
    <div>Popular items.</div>
    <div>Recent items.</div>
  </div>
</z-switcher>

<z-switcher>
  <ul class="z-nav z-nav-default">
    <li class="z-nav-header">Reports</li>
    <li class="z-active"><a href="#">Sales</a></li>
    <li><a href="#">Traffic</a></li>
  </ul>
  <div class="z-switcher">
    <div>Sales report.</div>
    <div>Traffic report.</div>
  </div>
</z-switcher>
```

> **Note:** Triggers carrying `data-toggle` or `data-open` belong to the dialog/drop system and are skipped during tab detection — that is how a tablist can host a dropdown item (see the tab recipes). `.z-nav-header` and `.z-nav-divider` children are ignored automatically.

### Collapsible, Manual & No Indicator

`collapsible` lets clicking the active tab close it, leaving no panel open (`active` becomes `-1`). `manual` makes arrow keys move focus without switching — Enter or Space activates the focused tab. `no-indicator` disables the sliding underline/pill on `.z-tab`/`.z-tab-alt`, keeping the static active style.

```html
<z-switcher collapsible>
  <ul class="z-tab">
    <li class="z-active"><button type="button">Click me again</button></li>
    <li><button type="button">Second</button></li>
  </ul>
  <div class="z-switcher">
    <div>Click the active tab once more to collapse this panel.</div>
    <div>Second panel.</div>
  </div>
</z-switcher>

<z-switcher manual>
  <ul class="z-tab">
    <li class="z-active"><button type="button">Focus only</button></li>
    <li><button type="button">Second</button></li>
  </ul>
  <div class="z-switcher">
    <div>Arrow keys move focus here without switching; press Enter or Space to activate.</div>
    <div>Second panel.</div>
  </div>
</z-switcher>

<z-switcher no-indicator>
  <ul class="z-tab-alt">
    <li class="z-active"><button type="button">Static pill</button></li>
    <li><button type="button">Second</button></li>
  </ul>
  <div class="z-switcher">
    <div>The pill jumps instead of sliding.</div>
    <div>Second panel.</div>
  </div>
</z-switcher>
```

```html
<z-switcher collapsible active="-1">…</z-switcher>
<z-switcher manual>…</z-switcher>
<z-switcher no-indicator orientation="vertical">…</z-switcher>
```

> **Note:** `active` sets the initial tab and stays in sync; `orientation` overrides the inferred keyboard direction, and `media` gates the vertical side layout of left/right tablists (see the vertical recipe).

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `active` | `number` | — | — | Index of the active tab, kept in sync with the shown panel. Set `-1` to collapse all when `collapsible` is on; an invalid or disabled index falls back to the first enabled tab. |
| `connect` | `string` | `''` | — | CSS selector for external panel containers, matched against the whole document. When empty, panels are taken from `.z-switcher` containers inside the host or from a following `.z-switcher` sibling. |
| `no-connect` | `boolean` | `false` | — | Disables panel switching: the tablist still manages active state and keyboard focus, but no panels are shown or hidden. |
| `manual` | `boolean` | `false` | — | Keyboard navigation moves focus without activating tabs; press Enter or Space to show the focused tab. |
| `collapsible` | `boolean` | `false` | — | Allows the active tab to be closed by clicking it again (or pressing Enter/Space on it), leaving no panel open and `active` at `-1`. |
| `orientation` | `'' \| 'horizontal' \| 'vertical'` | `''` | — | Overrides the tablist orientation used for keyboard navigation and `aria-orientation`. When empty, `.z-tab-left`, `.z-tab-right`, and `.z-nav` (without `.z-subnav`) infer vertical; everything else is horizontal. |
| `media` | `string` | `''` | — | Media query that gates a left/right tablist's vertical side layout: while it matches the side class is kept, and when it stops matching the side class is removed. |
| `animation` | `string` | `''` | — | Animation preset applied to a panel as it becomes active. A comma-separated pair uses the first class when moving forward and the second when moving backward. |
| `duration` | `number` | `150` | — | Panel animation duration in milliseconds; non-finite or negative values fall back to 150. |
| `no-indicator` | `boolean` | `false` | — | Disables the sliding indicator on `.z-tab` and `.z-tab-alt` tablists, leaving the active tab's static border or background in place. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `active`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `active` | `z-active` | ✓ | — | Class applied to the active tab item, its trigger, and the active panel; the default `cls` target for this component. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-switcher:before-change` | ✓ | `{ index: number; previousIndex: number; item: HTMLElement \| null; trigger: HTMLElement \| null; value: string \| null }` | Fires before the active tab changes; `preventDefault()` cancels the switch. Detail carries the target `index`, `previousIndex`, `item`, `trigger`, and `value`. |
| `z-switcher:change` | — | `{ index: number; previousIndex: number; item: HTMLElement \| null; trigger: HTMLElement \| null; value: string \| null }` | Fires after the active tab changes, with the same detail as `before-change`. |
| `z-switcher:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `index()` | — | `number` | Returns the index of the active tab, or `-1` when all tabs are collapsed. |
| `refresh()` | — | `void` | Re-scans the tablist and panels, rebinds listeners, and re-measures the indicator after the DOM changes. |
| `show()` | `target: number \| 'next' \| 'previous' \| string` | `boolean` | Shows a tab by index, by `next`/`previous` (wrapping over enabled tabs), or by a value/href string; returns `true` when the tab is shown. A negative index collapses all when `collapsible` is on. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |
| `data-open` | — | `descendant` | `config` | Triggers carrying `data-open` are skipped during tab detection; the attribute belongs to the dialog toggle system, not the switcher. |
| `data-switcher-ignore` | — | `descendant` | `config` | Excludes a tablist child from tab detection; `.z-nav-header` and `.z-nav-divider` children are ignored automatically. |
| `data-switcher-item` | `next`, `previous` | `descendant` | `trigger` | Turns a descendant element into a remote control: clicking it shows the tab whose index, value, or href matches the attribute, or steps through enabled tabs with `next`/`previous`. |
| `data-toggle` | — | `descendant` | `config` | Triggers carrying `data-toggle` are skipped during tab detection; the attribute belongs to the dialog toggle system, not the switcher. |
| `data-value` | — | `descendant` | `read-only` | Identifies a tab for `show()` and `active` targeting; read from the trigger or its item, falling back to the trigger href or the tab index. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-active` | `state` | `.z-switcher` | State class marking the active tab item, its trigger, and the active panel. |
| `.z-switcher` | `root` | `z-switcher` | Panel container: its direct children are the panels, and every child without `.z-active` is hidden. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowRight` / `ArrowLeft` | Move focus to the next / previous enabled tab, wrapping at the ends; reversed in RTL. Also activates the tab unless `manual` is set. | Focus is on a tab in a horizontal tablist |
| `ArrowDown` / `ArrowUp` | Move focus to the next / previous enabled tab, wrapping at the ends. Also activates the tab unless `manual` is set. | Focus is on a tab in a vertical tablist |
| `Home` / `End` | Move focus to the first / last enabled tab. | Focus is on a tab |
| `Enter` / ` ` | Show the focused tab, or collapse it when it is already active and `collapsible` is set. | Focus is on a tab |

## Accessibility

> The tablist gets `role="tablist"` and `aria-orientation`; each trigger gets `role="tab"`, `aria-selected`, `aria-controls`, and a roving `tabindex` (0 on the focused tab, -1 on the rest). Disabled triggers get `aria-disabled`.

> Panels get `role="tabpanel"` and `aria-labelledby` pointing at their trigger; inactive panels are `hidden`. Tab item wrappers that have no role get `role="presentation"`.

## Notes

- The tablist is resolved from `[data-part="tablist"]` or `[role="tablist"]`, then `.z-tab`, `.z-tab-alt`, `.z-subnav`, or `.z-nav`, then the first layout child. Tabs are its direct children that are links, buttons, or `role="tab"` elements, or whose first direct child is one.
- The sliding indicator is driven by the `--z-tab-indicator-*` variables on `.z-tab` and `.z-tab-alt` tablists (see the Tab component) and re-measures on resize.
- Clicking a tab whose href is a real URL navigates normally when no panel containers are connected; hash links and connected panels always switch in place.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Tab](https://0build.dev/docs/components/tab.md)
