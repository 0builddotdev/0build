# Sortable (`<z-sortable>`)

> Drag-and-drop reordering for lists, grids, and tables, with handles, cross-list groups, keyboard grabbing, and animated moves.

- **Kind:** controller
- **Category:** data
- **Inherits:** `Controller`, `Base`

## Examples

### Handle-Based Reordering

Wrap a list in `z-sortable`; items are marked `data-sortable-item` automatically. With `data-sortable-handle` present, only the handle starts a drag. Keyboard: focus a handle, press <kbd>Space</kbd> to grab, arrows to move, <kbd>Space</kbd> to drop, <kbd>Escape</kbd> to cancel.

```html
<z-sortable>
  <ul class="z-list">
    <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Draft proposal</li>
    <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Review copy</li>
    <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Ship release</li>
  </ul>
</z-sortable>
```

> **Note:** Set the same `group` on two sortables to drag items between them; `serialize()` returns the current order for persistence.

### Cross-List Groups

Sortables with the same non-empty `group` exchange items. An empty container reserves a drop area (`.z-sortable-empty`). Keyboard users grab an item with <kbd>Space</kbd>/<kbd>Enter</kbd>, move it with arrows, and jump between group members with <kbd>PageUp</kbd>/<kbd>PageDown</kbd>; <kbd>Esc</kbd> cancels.

```html
<div class="display-flex gap-2">
  <div style="flex: 1">
    <h3 class="z-h3">Backlog</h3>
    <z-sortable group="tasks">
      <ul class="z-list">
        <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Write spec</li>
        <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Design mockups</li>
        <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Update docs</li>
      </ul>
    </z-sortable>
  </div>
  <div style="flex: 1">
    <h3 class="z-h3">In progress</h3>
    <z-sortable group="tasks">
      <ul class="z-list">
        <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Ship release</li>
      </ul>
    </z-sortable>
  </div>
</div>
```

> **Note:** `z-sortable:added` fires on the receiving list, `removed` on the origin, and `change` on every reorder with the serialized `values`. The page auto-scrolls near viewport edges while dragging.

### No-Drag Items & Ghost Styling

`data-sortable-nodrag` pins an item in place (the legacy `cls-no-drag`). The floating drag clone is styled through `cls` parts — `cls="drag: z-card"` gives it the card look. Other parts: `item`, `placeholder`, `empty`, `base`, `custom`, `drag-state` (the class on `<html>` during a drag).

```html
<z-sortable cls="drag: z-card">
  <ul class="z-list">
    <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Drag me</li>
    <li data-sortable-nodrag>📌 Pinned — cannot be dragged</li>
    <li><span class="z-sortable-handle" data-sortable-handle>⠿</span> Drag me too</li>
  </ul>
</z-sortable>
```

```html
<z-sortable cls="drag: z-card; custom: my-list" handle=".my-handle" disabled>
  …
</z-sortable>
```

> **Note:** `disabled` turns off dragging and keyboard grabbing entirely; `threshold` (px) sets how far the pointer must move before a drag starts, so clicks still work; `no-animation`/`duration` control the move animation.

### Events, Serialize & Move API

`z-sortable:change` fires after every reorder with `action`, indices, and `values`; `start` is cancelable, `stop`/`cancel` end sessions. `serialize()` returns the order as strings (from `data-id`, falling back to `data-value` then `id`). `move(from, to)` reorders from JS. The log and button are demo-only markup.

```html
<button type="button" class="z-button z-button-small" id="so-move">move(0, 2)</button>

<z-sortable id="so-api">
  <ul class="z-list">
    <li data-id="a"><span class="z-sortable-handle" data-sortable-handle>⠿</span> Alpha</li>
    <li data-id="b"><span class="z-sortable-handle" data-sortable-handle>⠿</span> Bravo</li>
    <li data-id="c"><span class="z-sortable-handle" data-sortable-handle>⠿</span> Charlie</li>
  </ul>
</z-sortable>
```

```js
const so = document.querySelector('#list');

so.serialize(); // ['a', 'b', 'c'] from data-id / data-value / id
so.serialize('data-sku'); // any attribute
await so.move(0, 2); // fromIndex, toIndex, animate?
so.items(); // item elements in DOM order
so.refresh();

so.addEventListener('z-sortable:start', (event) => {
  if (isLocked(event.detail.item)) event.preventDefault(); // veto the grab
});
```

> **Note:** `items()` lists the item elements; `insertItemAnimated`/`removeItemAnimated` add/remove with the move animation; `refresh()` re-syncs after external DOM changes (a MutationObserver also watches automatically).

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
