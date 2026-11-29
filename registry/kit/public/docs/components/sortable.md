# Sortable (`<z-sortable>`)

> Drag-and-drop reordering for lists, grids, and tables, with handles, cross-list groups, keyboard grabbing, and animated moves.

- **Kind:** controller
- **Category:** data
- **Inherits:** `Controller`, `Base`

## Examples

### Usage

Drag and drop an element to a new location within the sortable grid, while the other items adjust to fit. This is great if you want to sort items like gallery or menu items. Wrap the list in `<z-sortable>`; a single `ul`/`ol` child is managed automatically.

```html
<z-sortable handle=".handle">
  <ul
    class="display-grid grid-cols gap md:grid-cols"
    style="--grid-cols: 2; --md-grid-cols: 4; --gap: 4"
  >
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 1
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 2
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 3
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 4
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 5
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 6
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 7
      </div>
    </li>
    <li>
      <div
        class="handle bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        Item 8
      </div>
    </li>
  </ul>
</z-sortable>
```

```html
<z-sortable>
  <div></div>
  <div></div>
</z-sortable>
```

### Handle

By default, the entire sortable element can be used for drag and drop sorting. To create a handle which will be used instead, set `handle` to a selector and add the handle class to the element that you want to use as a handle. The handle icon uses `<z-icon>`.

```html
<z-sortable handle=".z-sortable-handle">
  <ul
    class="display-grid grid-cols gap md:grid-cols"
    style="--grid-cols: 2; --md-grid-cols: 4; --gap: 4"
  >
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 1
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 2
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 3
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 4
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 5
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 6
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 7
      </div>
    </li>
    <li>
      <div
        class="display-flex items-center justify-center bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
      >
        <span class="z-sortable-handle mr size" style="--size: 4; --mr: 2">
          <z-icon icon="move"></z-icon>
        </span>
        Item 8
      </div>
    </li>
  </ul>
</z-sortable>
```

```html
<z-sortable handle=".z-sortable-handle">
  <ul>
    <li>
      <div class="z-sortable-handle"></div>
      <!-- ... -->
    </li>
  </ul>
</z-sortable>
```

### Group

To be able to sort items from one list to another, group them by setting the same `group` name on each `<z-sortable>`. An empty container reserves a drop area. Non-list containers are marked with `data-sortable-target`.

```html
<div
  class="display-grid grid-cols gap md:grid-cols"
  style="--grid-cols: 1; --md-grid-cols: 3; --gap: 4"
>
  <div class="z-placeholder">
    <h4 class="z-h4 mb" style="--mb: 4">Group 1</h4>
    <z-sortable group="sortable-group">
      <div class="space-y" style="--space-y: 4" data-sortable-target>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 1
        </div>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 2
        </div>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 3
        </div>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 4
        </div>
      </div>
    </z-sortable>
  </div>
  <div class="z-placeholder">
    <h4 class="z-h4 mb" style="--mb: 4">Group 2</h4>
    <z-sortable group="sortable-group">
      <div class="space-y" style="--space-y: 4" data-sortable-target>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 1
        </div>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 2
        </div>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 3
        </div>
        <div
          class="bg/o color p text-center"
          style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        >
          Item 4
        </div>
      </div>
    </z-sortable>
  </div>
  <div class="z-placeholder">
    <h4 class="z-h4 mb" style="--mb: 4">Empty Group</h4>
    <z-sortable group="sortable-group">
      <div class="space-y" style="--space-y: 4" data-sortable-target></div>
    </z-sortable>
  </div>
</div>
```

```html
<z-sortable group="my-group">
  <div data-sortable-target>
    <div></div>
  </div>
</z-sortable>

<z-sortable group="my-group">
  <div data-sortable-target>
    <div></div>
  </div>
</z-sortable>
```

### Custom class

You can apply one or more custom classes to the floating drag clone while an item is being dragged. The legacy `cls-custom` option maps to the `drag` styling part: `cls="drag: z-placeholder"`.

```html
<z-sortable cls="drag: z-placeholder">
  <ul class="max-w-sm space-y" style="--space-y: 4">
    <li
      class="bg/o color p text-center"
      style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    >
      <a href="#">Item 1</a>
    </li>
    <li
      class="bg/o color p text-center"
      style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    >
      <a href="#">Item 2</a>
    </li>
    <li
      class="bg/o color p text-center"
      style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    >
      <a href="#">Item 3</a>
    </li>
    <li
      class="bg/o color p text-center"
      style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    >
      <a href="#">Item 4</a>
    </li>
  </ul>
</z-sortable>
```

```html
<z-sortable cls="drag: my-class">
  <ul>
    <!-- ... -->
  </ul>
</z-sortable>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `target` | `string` | `''` | — | Selector of the sortable container inside the host. Defaults to `[data-sortable-target]`, a single `ul`/`ol`/`table` child (tables use their first `tbody`), or the host itself. |
| `group` | `string` | `''` | — | Shared group name; items can be dragged between sortables with the same non-empty group. |
| `handle` | `string` | `''` | — | Selector for drag handles inside each item. Defaults to `[data-sortable-handle]`; with no handles the whole item is draggable. |
| `threshold` | `number` | `5` | — | Pointer movement in pixels before a drag starts (default 5), so clicks on items still work. |
| `duration` | `number` | `150` | — | Move animation duration in milliseconds (default 150). |
| `no-animation` | `boolean` | `false` | — | Disables move animations. |
| `disabled` | `boolean` | `false` | — | Disables dragging and keyboard grabbing; cancels any active session. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `custom`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `base` | `z-sortable` | ✓ | — | Class applied to the managed container (default `z-sortable`). |
| `custom` | — | ✓ | — | Extra class applied to the container; the default `cls` target for this component (empty by default). |
| `drag` | `z-sortable-drag` | ✓ | — | Class of the floating drag clone (default `z-sortable-drag`). |
| `drag-state` | `z-drag` | ✓ | — | Class applied to `<html>` while a drag is active (default `z-drag`), forcing grabbing cursors. |
| `empty` | `z-sortable-empty` | ✓ | — | Class applied to the container when it has no items (default `z-sortable-empty`). |
| `item` | `z-sortable-item` | ✓ | — | Class applied to each sortable item (default `z-sortable-item`). |
| `no-drag` | `z-sortable-nodrag` | ✓ | — | Class applied to non-draggable items (default `z-sortable-nodrag`). |
| `placeholder` | `z-sortable-placeholder` | ✓ | — | Class of the gap element left at the drag position (default `z-sortable-placeholder`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-sortable-drag-z-index` | `1050` | `.z-sortable-drag` | `z-index` | Stacking order of the floating drag clone. |
| `--z-sortable-empty-min-height` | `3.5rem` | `.z-sortable-empty` | `min-height` | Minimum height reserved by an empty container as a drop target. |
| `--z-sortable-placeholder-opacity` | `0` | `.z-sortable-placeholder` | `opacity` | Opacity of the drop-position placeholder. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-sortable:added` | — | `{ item: HTMLElement; index: number; from: Sortable; sortable: Sortable }` | Fires on the receiving sortable when an item arrives from another group member. Detail includes the item and its new index. |
| `z-sortable:cancel` | — | `{ item: HTMLElement; sortable: this }` | Fires when a session is cancelled (Escape or a vetoed start) and the item returns to its origin. |
| `z-sortable:change` | — | `{ item: HTMLElement; action: "moved"; index: number; previousIndex: number; values: string[] }` | Fires after any reorder with `item`, `action` (`moved`/`added`/`removed`), indices, and the serialized `values`. |
| `z-sortable:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |
| `z-sortable:move` | — | `{ item: HTMLElement; sortable: this; targetSortable: Sortable }` | Fires while the dragged item hovers a new position (and on keyboard moves). Detail includes the item and target index. |
| `z-sortable:moved` | — | `{ item: HTMLElement; index: number; previousIndex: number; sortable: this }` | Fires after an item is moved (drag drop, keyboard drop, or `move()`). Detail: `item`, `index`, `previousIndex`, `sortable`. |
| `z-sortable:removed` | — | `{ item: HTMLElement; previousIndex: number; to: Sortable; sortable: Sortable }` | Fires on the origin sortable when an item leaves for another group member. |
| `z-sortable:start` | ✓ | `{ item: HTMLElement; index: number; sortable: this }` | Cancelable; fires when a drag or keyboard grab begins. Detail: `item`, `index`, `sortable`. `preventDefault()` cancels the session. |
| `z-sortable:stop` | — | `{ item: HTMLElement; index: number; sortable: this }` | Fires when a drag or keyboard session ends, whether dropped or cancelled. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `hasAnimatingItems()` | — | `boolean` | Returns whether move animations are still running. |
| `insertItemAnimated()` | `item: HTMLElement`, `reference: Element \| null` | `void` | Inserts an element at an index with the move animation. |
| `items()` | — | `HTMLElement[]` | Returns the current item elements in DOM order. |
| `move()` | `fromIndex: number`, `toIndex: number`, `animate?: boolean = true` | `Promise<void>` | Moves the item at `fromIndex` to `toIndex`, optionally without animation; fires `moved`/`change`/`stop`. |
| `refresh()` | — | `void` | Re-syncs container/item classes, handles, and observers. |
| `removeItemAnimated()` | `item: HTMLElement` | `void` | Removes an element with the move animation. |
| `serialize()` | `attribute?: string = 'data-id'` | `string[]` | Returns the item order as strings: the given attribute (default `data-id`), falling back to `data-value` then `id`. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |
| `data-sortable-handle` | — | `descendant` | `config` | Marks a drag handle inside an item; only handles start drags when present. |
| `data-sortable-item` | — | `descendant` | `config` | Marks (and is auto-added to) sortable items. |
| `data-sortable-nodrag` | — | `descendant` | `config` | Excludes an item from dragging. |
| `data-sortable-target` | — | `descendant` | `config` | Marks the sortable container when `target` is unset. |
| `data-value` | — | `descendant` | `read-only` | Fallback identity used by `serialize()` when the serialized attribute is absent. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-sortable` | `root` | `z-sortable` | Root class on the managed container. |
| `.z-sortable-drag` | `state` | `.z-sortable` | The floating clone that follows the pointer during a drag. |
| `.z-sortable-empty` | `state` | `.z-sortable` | State class on an empty container; reserves a minimum drop area. |
| `.z-sortable-handle` | `element` | `.z-sortable` | Drag-handle affordance with a grab cursor. |
| `.z-sortable-placeholder` | `state` | `.z-sortable` | The gap element marking the current drop position. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Space` / `Enter` | Grab the focused item (or its handle); press again to drop. | — |
| `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` / `Home` / `End` | Move the grabbed item within the list. | An item is grabbed. |
| `PageUp` / `PageDown` | Move the grabbed item to the previous/next sortable in the same group (Alt+arrows also works). | An item is grabbed and `group` is set. |
| `Escape` | Cancel the grab or drag and return the item to its origin. | — |

## Accessibility

> Handles are kept button-accessible; keyboard grabbing moves items with live position feedback and restores focus after drops.

> Interactive content inside items (inputs, buttons, links, editable regions) never starts a drag.

## Notes

- Dragging uses a floating clone plus a placeholder; the original item stays in the DOM until drop.
- Near viewport edges the page auto-scrolls while dragging.
- A MutationObserver keeps classes and handles in sync when items change; the follow-up click after a drag is suppressed.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Filter](https://0build.dev/docs/components/filter.md)
