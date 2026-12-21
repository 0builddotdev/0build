# Filter (`<z-filter>`)

> Filters and sorts a list of items from declarative controls, with animated show/hide, grouped filters, and empty-state handling.

- **Kind:** controller
- **Category:** data
- **Inherits:** `Controller`, `Base`

## Examples

### Usage

Wrap filter controls and a `data-filter-target` list inside `<z-filter>`, marking clickable controls with `data-filter-control`. An optional `data-filter-empty` element displays when no items match.

```html
<z-filter>
  <ul class="z-subnav z-subnav-primary flex-wrap gap-y" style="--gap-y: 2">
    <li class="z-active" data-filter-control=""><a href="#">All</a></li>
    <li data-filter-control=".tag-white"><a href="#">White</a></li>
    <li data-filter-control=".tag-blue"><a href="#">Blue</a></li>
    <li data-filter-control=".tag-black"><a href="#">Black</a></li>
  </ul>

  <ul
    data-filter-target
    class="display-grid grid-cols gap mt"
    style="--grid-cols: 3; --gap: 3; --mt: 4"
  >
    <li class="tag-white">
      <div class="z-card z-card-body z-text-center">White Item 1</div>
    </li>
    <li class="tag-blue">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-primary) 12%, transparent)"
      >
        Blue Item 1
      </div>
    </li>
    <li class="tag-black">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-muted) 40%, transparent)"
      >
        Black Item 1
      </div>
    </li>
    <li class="tag-blue">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-primary) 12%, transparent)"
      >
        Blue Item 2
      </div>
    </li>
    <li class="tag-white">
      <div class="z-card z-card-body z-text-center">White Item 2</div>
    </li>
    <li class="tag-black">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-muted) 40%, transparent)"
      >
        Black Item 2
      </div>
    </li>
  </ul>

  <p class="mt color" style="--mt: 4; --color: var(--z-muted-f)" data-filter-empty hidden>
    No items match this filter.
  </p>
</z-filter>
```

### Animations

Set the `animation` attribute on `<z-filter>` to `slide` (default), `fade`, `delayed-fade`, or `none` (or use `no-animation`) to control item transitions.

```html
<z-filter animation="fade">
  <ul class="z-subnav z-subnav-primary flex-wrap gap-y" style="--gap-y: 2">
    <li class="z-active" data-filter-control=""><a href="#">All</a></li>
    <li data-filter-control=".cat-design"><a href="#">Design</a></li>
    <li data-filter-control=".cat-code"><a href="#">Code</a></li>
  </ul>

  <ul
    data-filter-target
    class="display-grid grid-cols gap mt"
    style="--grid-cols: 3; --gap: 3; --mt: 4"
  >
    <li class="cat-design">
      <div class="z-card z-card-body z-text-center">Typography</div>
    </li>
    <li class="cat-code">
      <div class="z-card z-card-body z-text-center">Components</div>
    </li>
    <li class="cat-design">
      <div class="z-card z-card-body z-text-center">Color Tokens</div>
    </li>
    <li class="cat-code">
      <div class="z-card z-card-body z-text-center">Directives</div>
    </li>
    <li class="cat-design">
      <div class="z-card z-card-body z-text-center">Spacing Scale</div>
    </li>
    <li class="cat-code">
      <div class="z-card z-card-body z-text-center">Events</div>
    </li>
  </ul>
</z-filter>
```

### Active State & Reset

Add `.z-active` to a control to pre-apply that filter on load, filter against metadata attributes like `data-color`, and add an empty `data-filter-control` to reset the view.

```html
<z-filter>
  <ul class="z-subnav z-subnav-primary flex-wrap gap-y" style="--gap-y: 2">
    <li data-filter-control=""><a href="#">Reset</a></li>
    <li data-filter-control="[data-color='white']"><a href="#">White</a></li>
    <li class="z-active" data-filter-control="[data-color='blue']">
      <a href="#">Blue</a>
    </li>
    <li data-filter-control="[data-color='black']"><a href="#">Black</a></li>
  </ul>

  <ul
    data-filter-target
    class="display-grid grid-cols gap mt"
    style="--grid-cols: 3; --gap: 3; --mt: 4"
  >
    <li data-color="white">
      <div class="z-card z-card-body z-text-center">White Card</div>
    </li>
    <li data-color="blue">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-primary) 12%, transparent)"
      >
        Blue Card 1
      </div>
    </li>
    <li data-color="black">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-muted) 40%, transparent)"
      >
        Black Card
      </div>
    </li>
    <li data-color="blue">
      <div
        class="z-card z-card-body z-text-center"
        style="background: color-mix(in srgb, var(--z-primary) 12%, transparent)"
      >
        Blue Card 2
      </div>
    </li>
  </ul>
</z-filter>
```

### Groups

Use `data-group` with `data-filter` to combine multiple independent filter groups. Items must satisfy all active groups, or the `data-filter-empty` element is revealed.

```html
<z-filter>
  <div class="display-flex flex-wrap items-center gap" style="--gap: 4">
    <ul class="z-subnav z-subnav-primary">
      <li class="z-active" data-filter-control="" data-group="color">
        <a href="#">All Colors</a>
      </li>
      <li data-filter-control data-group="color" data-filter="[data-color='blue']">
        <a href="#">Blue</a>
      </li>
      <li data-filter-control data-group="color" data-filter="[data-color='white']">
        <a href="#">White</a>
      </li>
    </ul>

    <ul class="z-subnav z-subnav-primary">
      <li class="z-active" data-filter-control="" data-group="size">
        <a href="#">All Sizes</a>
      </li>
      <li data-filter-control data-group="size" data-filter="[data-size='sm']">
        <a href="#">Small</a>
      </li>
      <li data-filter-control data-group="size" data-filter="[data-size='lg']">
        <a href="#">Large</a>
      </li>
    </ul>

    <button class="z-button z-button-default z-button-small" type="button" data-filter-control="">
      Reset
    </button>
  </div>

  <ul
    data-filter-target
    class="display-grid grid-cols gap mt"
    style="--grid-cols: 3; --gap: 3; --mt: 4"
  >
    <li data-color="blue" data-size="sm">
      <div class="z-card z-card-body z-text-center">Blue · Small</div>
    </li>
    <li data-color="blue" data-size="lg">
      <div class="z-card z-card-body z-text-center">Blue · Large</div>
    </li>
    <li data-color="white" data-size="sm">
      <div class="z-card z-card-body z-text-center">White · Small</div>
    </li>
  </ul>

  <p class="mt color" style="--mt: 4; --color: var(--z-muted-f)" data-filter-empty hidden>
    No items match the selected combination (try White + Large).
  </p>
</z-filter>
```

### Sorting

Pass `sort: data-key` (and optionally `order: desc`) in `data-filter-control`, or set separate `data-sort` / `data-order` attributes. Passing `sort: ` clears sorting back to the original order.

```html
<z-filter>
  <ul class="z-subnav z-subnav-primary flex-wrap gap-y" style="--gap-y: 2">
    <li class="z-active" data-filter-control="sort: "><a href="#">Default</a></li>
    <li data-filter-control="sort: data-date"><a href="#">Date (Asc)</a></li>
    <li data-filter-control="sort: data-date; order: desc">
      <a href="#">Date (Desc)</a>
    </li>
    <li data-filter-control="sort: data-name"><a href="#">Name (A–Z)</a></li>
  </ul>

  <ul
    data-filter-target
    class="display-grid grid-cols gap mt"
    style="--grid-cols: 3; --gap: 3; --mt: 4"
  >
    <li data-date="2025-03-10" data-name="Charlie">
      <div class="z-card z-card-body">
        <strong>Charlie</strong>
        <div class="z-text-small color" style="--color: var(--z-muted-f)">2025-03-10</div>
      </div>
    </li>
    <li data-date="2025-01-15" data-name="Alpha">
      <div class="z-card z-card-body">
        <strong>Alpha</strong>
        <div class="z-text-small color" style="--color: var(--z-muted-f)">2025-01-15</div>
      </div>
    </li>
    <li data-date="2025-02-22" data-name="Bravo">
      <div class="z-card z-card-body">
        <strong>Bravo</strong>
        <div class="z-text-small color" style="--color: var(--z-muted-f)">2025-02-22</div>
      </div>
    </li>
  </ul>
</z-filter>
```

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

## Related

- [Sortable](https://0build.dev/docs/components/sortable.md)
