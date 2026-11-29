# Filter (`<z-filter>`)

> Filters and sorts a list of items from declarative controls, with animated show/hide, grouped filters, and empty-state handling.

- **Kind:** controller
- **Category:** data
- **Inherits:** `Controller`, `Base`

## Examples

### Filter & Sort Controls

Controls carry `data-filter-control` with a CSS selector (or `filter`/`group`/`sort`/`order` options). The list is marked `data-filter-target`; items stay visible only while they match every active filter. `data-filter-empty` elements appear when nothing matches.

```html
<z-filter>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-filter-control>All</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-design">Design</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-dev">Development</button>
    <button type="button" class="z-button z-button-small" data-filter-control="sort: :text; order: desc">Sort Z–A</button>
  </div>
  <ul class="z-list" data-filter-target>
    <li class="tag-design">Brand guidelines</li>
    <li class="tag-dev">API reference</li>
    <li class="tag-design">Icon set</li>
    <li class="tag-dev">Changelog</li>
  </ul>
  <p data-filter-empty hidden>No items match.</p>
</z-filter>
```

> **Note:** Sorting reorders the DOM; the empty-value control restores the original order. Listen for `z-filter:change` to read `matchingCount` and `totalCount`.

### Show/Hide Animations

`animation` picks the transition: `slide` (default, FLIP move/resize), `fade`, `delayed-fade` (staggered), or `none` for instant updates. `duration` sets the length (default 250 ms); `no-animation` disables transitions regardless of the mode.

```html
<h3 class="z-h3">Fade</h3>
<z-filter animation="fade">
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-filter-control>All</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-a">A</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-b">B</button>
  </div>
  <ul class="z-list" data-filter-target>
    <li class="tag-a">Item A1</li>
    <li class="tag-b">Item B1</li>
    <li class="tag-a">Item A2</li>
    <li class="tag-b">Item B2</li>
  </ul>
</z-filter>

<h3 class="z-h3">Delayed fade</h3>
<z-filter animation="delayed-fade">
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-filter-control>All</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-a">A</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-b">B</button>
  </div>
  <ul class="z-list" data-filter-target>
    <li class="tag-a">Item A1</li>
    <li class="tag-b">Item B1</li>
    <li class="tag-a">Item A2</li>
    <li class="tag-b">Item B2</li>
  </ul>
</z-filter>
```

> **Note:** Hidden items get both `hidden` and `display: none`, so they leave the layout and the accessibility tree. Controls reflect their state with `aria-pressed` and the active class (`.z-active` by default, retargetable via `cls`).

### Independent Filter Groups

`data-group` names an independent filter group; one control per group can be active at a time, and the groups combine with AND. An empty `data-filter-control` value resets its group (shows all). Without groups, controls share one state and toggling one replaces the previous filter.

```html
<z-filter>
  <div class="display-flex gap-2">
    <span>Color:</span>
    <button type="button" class="z-button z-button-small" data-filter-control data-group="color">All</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".color-red" data-group="color">Red</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".color-blue" data-group="color">Blue</button>
  </div>
  <div class="display-flex gap-2">
    <span>Size:</span>
    <button type="button" class="z-button z-button-small" data-filter-control data-group="size">All</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".size-s" data-group="size">Small</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".size-l" data-group="size">Large</button>
  </div>
  <ul class="z-list" data-filter-target>
    <li class="color-red size-s">Red / Small</li>
    <li class="color-red size-l">Red / Large</li>
    <li class="color-blue size-s">Blue / Small</li>
    <li class="color-blue size-l">Blue / Large</li>
  </ul>
  <p data-filter-empty hidden>No items match both groups.</p>
</z-filter>
```

```html
<button type="button" data-filter-control=".tag-news" data-group="type">News</button>
<button type="button" data-filter-control=".tag-blog" data-group="type">Blog</button>
<button type="button" data-filter-control=".year-2026" data-group="year">2026</button>
```

> **Note:** `sel-active` seeds the initial state from matching controls (e.g. `.z-active`); without it, controls already carrying the active class seed the state. `target` can point at external containers anywhere in the document.

### Sorting & Metadata

A control with `data-sort` sorts by that attribute (`data-<key>` is also checked); `:text` sorts by text content. Numeric values sort numerically. `data-order` picks `asc` (default) or `desc`; an empty `data-sort` clears sorting and restores the original DOM order. The same options can be packed into one `data-filter-control="sort: data-priority; order: desc"` value.

```html
<z-filter>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-filter-control="sort: data-priority; order: asc">Priority ↑</button>
    <button type="button" class="z-button z-button-small" data-filter-control="sort: data-priority; order: desc">Priority ↓</button>
    <button type="button" class="z-button z-button-small" data-filter-control="sort: :text; order: asc">Name A–Z</button>
    <button type="button" class="z-button z-button-small" data-filter-control="sort:">Original order</button>
  </div>
  <ul class="z-list" data-filter-target>
    <li data-priority="3">Write tests</li>
    <li data-priority="1">Fix login bug</li>
    <li data-priority="2">Update dependencies</li>
    <li data-priority="10">Refactor parser</li>
  </ul>
</z-filter>
```

```html
<button type="button" data-sort="data-price" data-order="desc">Price ↓</button>
<button type="button" data-sort=":text">Name A–Z</button>
<li data-price="19">Basic</li>
<li data-price="49">Pro</li>
```

> **Note:** Sorting reorders the DOM and combines with active filters. Filter works with any layout — lists, CSS grids, cards — the legacy masonry grid is just a layout choice, not a filter feature.

### Events & State API

`z-filter:after-filter` (and `change`) fire with `matchingCount`, `totalCount`, and the `state`; `before-filter` is cancelable. `getState()` returns `{ filter, sort }`, `setState()` applies a state programmatically, `reset()` clears everything back to the original order, and `apply(controlEl)` activates a control as if clicked. The log and buttons are demo-only markup.

```html
<div class="display-flex gap-2">
  <button type="button" class="z-button z-button-small" id="fi-reset">reset()</button>
  <button type="button" class="z-button z-button-small" id="fi-state">setState(.tag-dev)</button>
</div>

<z-filter id="fi-api">
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-filter-control>All</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-design">Design</button>
    <button type="button" class="z-button z-button-small" data-filter-control=".tag-dev">Development</button>
  </div>
  <ul class="z-list" data-filter-target>
    <li class="tag-design">Brand guidelines</li>
    <li class="tag-dev">API reference</li>
    <li class="tag-design">Icon set</li>
    <li class="tag-dev">Changelog</li>
  </ul>
</z-filter>
```

```js
const fi = document.querySelector('#catalog');

fi.getState(); // { filter: { color: '.color-red' }, sort: ['data-price', 'desc'] }
await fi.setState({ filter: { '': '.tag-new' }, sort: [':text', 'asc'] });
await fi.reset(); // clear filters + sorting, restore original order
await fi.apply(document.querySelector('#btn-sale')); // as if clicked
fi.refresh();

fi.addEventListener('z-filter:before-filter', (event) => {
  if (isBusy()) event.preventDefault(); // keep the current state
});
```

> **Note:** A MutationObserver re-applies the state when items are added or removed, including in external targets; `refresh()` re-indexes manually. `data-filter-empty` elements and `<template>` children are never treated as items.

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `target` | `string` | `''` | — | Selector of the container(s) whose children are filtered. Defaults to owned `[data-filter-target]` descendants; a selector with no internal match falls back to the document, so external lists work too. |
| `sel-active` | `string` | `''` | — | Selector seeding the initial state from matching controls (e.g. `.z-active`); `false` disables seeding. Without it, controls carrying the active class seed the state. |
| `animation` | `FilterAnimation` | `'slide'` | — | Transition style when items show/hide: `slide` (FLIP move/resize), `fade`, `delayed-fade` (staggered fade), or `none`/`false`/empty for instant updates. |
| `no-animation` | `boolean` | `false` | — | Disables all transition animation regardless of `animation`. |
| `duration` | `number` | `250` | — | Transition duration in milliseconds (default 250). |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `active`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `active` | `z-active` | ✓ | — | Class toggled on controls whose filter/sort configuration matches the current state (default `z-active`). |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-filter:after-filter` | — | `{ state: FilterState; matchingCount: number; totalCount: number }` | Fires after the state is applied with `state`, `matchingCount`, and `totalCount`. |
| `z-filter:before-filter` | ✓ | `{ state: { filter: { [x: string]: string; }; sort: string[]; }; previousState: FilterState }` | Cancelable; fires before a state change with `state` and `previousState` in detail. `preventDefault()` keeps the current state. |
| `z-filter:change` | — | `{ state: FilterState; matchingCount: number; totalCount: number }` | Fires after every applied state change, with the same detail as `after-filter`. |
| `z-filter:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `apply()` | `controlEl: HTMLElement`, `animate?: boolean = true` | `Promise<void>` | Applies a control element's configuration (as if it were clicked), optionally without animation. |
| `getState()` | — | `FilterState` | Returns a copy of the current state: `filter` (group → selector map) and `sort` (`[key, order]` or `[]`). |
| `refresh()` | — | `void` | Re-indexes items, re-syncs control classes/ARIA, and re-applies the current state without events. |
| `reset()` | `animate?: boolean = true` | `Promise<void>` | Clears all filters and sorting (back to the original order). |
| `setState()` | `state: Partial<FilterState>`, `animate?: boolean = true` | `Promise<void>` | Sets the state directly, firing `before-filter`/`after-filter`/`change`; resolves when transitions finish. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-filter` | — | `descendant` | `config` | On a control: the CSS selector an item must match to stay visible. Empty value shows all items. |
| `data-filter-control` | — | `descendant` | `config` | Marks a clickable control. The value is a filter selector, or `filter: …; group: …; sort: …; order: …` options; separate `data-filter`/`data-group`/`data-sort`/`data-order` attributes override the parsed keys. |
| `data-filter-empty` | — | `descendant` | `config` | Marks an empty-state element; shown only when no items match. |
| `data-filter-target` | — | `descendant` | `config` | Marks a container whose children are filtered when `target` is unset. |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |
| `data-group` | — | `descendant` | `config` | On a control: names an independent filter group, so several groups can be active at once (AND-combined). |
| `data-order` | `asc`, `desc` | `descendant` | `trigger` | Sort direction on a sort control: `asc` (default) or `desc`. |
| `data-sort` | — | `descendant` | `config` | On a control: the attribute to sort by (`data-<key>` is also checked), or `:text` for text content. Empty value clears sorting. Numeric values sort numerically. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Enter` / `Space` | Activates the focused filter control (native buttons/links keep their default behavior). | — |

## Accessibility

> Controls get `aria-pressed` (or `aria-selected` for `role="tab"`) reflecting whether their configuration is active, and are kept button-accessible.

> Hidden items receive both `hidden` and `display: none` so they leave the layout and accessibility tree.

## Notes

- Sorting reorders the DOM; clearing the sort restores the original item order.
- A MutationObserver re-applies the state when items are added or removed, including in external targets.
- Items marked `data-filter-empty` and `<template>` children are never treated as filterable items.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Sortable](https://0build.dev/docs/components/sortable.md)
