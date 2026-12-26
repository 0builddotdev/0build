# Release Notes

> Release notes and migration examples for 0build (latest: `v0.9.5`).

## v0.9.5 — Mobile Number Input Fix

> Fixes `<z-input-number>` double-counting on rapid mobile taps and hardens touch press-and-hold behavior on iOS and Android.

- **Version:** `v0.9.5`
- **Date:** 2026-12-26

## Highlights

- Fixed `<z-input-number>` counting twice on mobile taps when synthetic `click` arrives after `pointerup`.
- Hardened touch press-and-hold: ignores non-primary multi-touch contacts, prevents iOS callout/selection and active-hold context menus, and stops repeating on window blur.

## Number input

- Fixed a mobile race where tapping `+` or `−` rapidly counted twice. Pointer-triggered clicks (`detail !== 0` or a non-empty `pointerType`) are now ignored directly after `pointerdown`, and the fallback guard for synthetic `detail === 0` clicks uses a tracked, cancellable 500ms timer instead of an uncancelled `setTimeout(..., 0)`.
- Ignored non-primary pointer contacts (`!e.isPrimary`) so multi-touch does not double-step or interrupt an active hold.
- Stopped scheduling hold-repeat timers when already at `min`/`max`, and stopped active holds if the window loses focus (`blur`).
- Prevented `contextmenu` while a button hold is active (without blocking normal desktop right-click) and added `-webkit-user-select: none` and `-webkit-touch-callout: none` to `.z-input-number-button` to stop iOS long-press callouts.

---

## v0.9.4 — Number & File Inputs, Date Ranges, Custom Scrollbar

> New `<z-input-number>`, headless `<z-input-file>`, date range picking with `<z-calendar-range>` and `<z-input-date-range>`, and `<z-scroll>`, a custom scrollbar that looks the same on every OS and browser. All come with skeletons and component pages. Recipes now use only real classes, utilities with `--variables`, and `<z-icon>`. Breaking for Tailwind CSS users: the guide's `@theme` color names changed.

- **Version:** `v0.9.4`
- **Date:** 2026-12-22

## Highlights

- Breaking (Tailwind CSS only): the `@theme` colors are renamed to match the 0build tokens, e.g. `bg-background` → `bg-bg`, `text-muted-foreground` → `text-muted-f`. See the migration table below.
- New `<z-input-number>`: stepper with min/max/step, hold-to-repeat, and spinbutton keys (inputs pack).
- New `<z-input-file>`: headless file input with drag-and-drop, validation, previews, and plain form posts (inputs pack).
- New `<z-calendar-range>` and `<z-input-date-range>` for picking a start and end date (date pack).
- New `<z-scroll>`: native scrolling with a custom overlay scrollbar, consistent across OS and browsers (scroll pack).
- Built-in skeletons for the new inputs and calendar, so pages don't shift while JS loads.
- Recipes use only classes that exist, utilities with `--variables` (no CSS properties in `style`), and `<z-icon>` instead of hand-written SVG.

## Breaking: Tailwind CSS color names

This only affects projects that use Tailwind CSS with `kit-standalone.css`. The `@theme` block in the [Tailwind CSS guide](https://0build.dev/docs/guides/tailwind.md) now names each color after its 0build token without the `--z-` prefix. The `--z-*` tokens themselves are unchanged, so an existing `@theme` block keeps working until you replace it. To migrate, copy the new `@theme` block and rename the classes in your markup in the same change, including variants and opacity modifiers (`hover:bg-popover/50` → `hover:bg-drop/50`):

| Old color | New color | Example |
| --- | --- | --- |
| `background` | `bg` | `bg-background` → `bg-bg` |
| `foreground` | `bg-f` | `text-foreground` → `text-bg-f` |
| `popover` | `drop` | `bg-popover` → `bg-drop` |
| `popover-foreground` | `drop-f` | `text-popover-foreground` → `text-drop-f` |
| `ring` | `focus` | `ring-ring` → `ring-focus` |
| `*-foreground` (`card`, `primary`, `secondary`, `muted`, `accent`, `danger`, `info`, `success`, `warning`) | `*-f` | `text-muted-foreground` → `text-muted-f` |

## Number input

- `<z-input-number>` with `min`, `max`, `step`, and opt-in `wheel`. Typed values snap to the step and clamp on blur or Enter; an empty field stays empty.
- Arrow keys step by one, PageUp/PageDown by ten, Home/End jump to the bounds. Holding a button repeats.
- Submits through a hidden input named by `name`; fires `z-input-number:input`.

## File input

- `<z-input-file>` ships no styles: mark your own markup with `data-dropzone`, `data-browse`, and `data-list`, and give an `item` template with `data-name`, `data-size`, `data-preview`, and `data-remove`. Its drag state is the `dragover` part: `cls="dragover: bg/o"` adds utility classes to the dropzone while files are dragged over it.
- `accept`, `max-size`, and `max-files` are checked on drop as well as in the picker; refused files fire `z-input-file:reject` with a reason.
- A real `<input type="file">` is kept in sync, so a normal form post sends the files (`name[]` with `multiple`).

## Date ranges

- `<z-calendar-range>`: the first click sets the start, the second the end (swapped if earlier), a third starts over. Hovering or arrow-key focus previews the range. A range can't include a disabled date.
- `<z-input-date-range>`: a dropdown field around it. It closes when the end is picked; an unfinished pick doesn't change the field. Shows `Mar 05, 2026 – Mar 12, 2026` (`display-format`). Its dropdown stacks above page content like `z-select` and `z-input-date`.
- Both take `value="YYYY-MM-DD,YYYY-MM-DD"`, submit as `name[]` (start, end), and fire `z-calendar-range:change` / `z-input-date-range:change` with `value`, `start`, and `end`. Both have `clear()`.
- The range is drawn as one continuous band. Its variables (`--z-cal-range-bg`, `--z-cal-range-bg-o`, `--z-cal-range-preview-bg-o`, `--z-cal-range-radius`) sit on the calendar root, so `stl="host-inner: --z-cal-range-bg: var(--z-success)"` recolors it.

## Custom scrollbar

- `<z-scroll>` wraps a `[data-scroll-viewport]` child. The viewport keeps native scrolling (wheel, touch, keyboard, find-in-page); only the bar is drawn by the component, the same on every OS and browser.
- `visibility="auto"` (default: shows while scrolling or hovered, then fades), `always`, or `never`. Both axes and RTL are supported; dragging the thumb, clicking the track, and wheel over the bar all scroll. Scroll it from code with the standard APIs on the viewport (`scrollTop`, `scrollTo()`, `scrollIntoView()`); the bar follows.
- Size `<z-scroll>` with the `h` or `max-h` utility. Style it with the `--z-scroll-*` variables or the `data-overflow-x`, `data-overflow-y`, `data-scrolling`, and `data-dragging` attributes. Before the script loads the area already scrolls with the native bar, so code can scroll the viewport at any time.

## Skeletons

- `z-input-number` and `z-input-date-range` reserve the height of a form field, sized from the `z-form-*` class in `cls`.
- `z-calendar-range` reserves the same space as `z-calendar`: header, weekday row, and 6 weeks, including the `z-cal-divider` variant.

## Docs

- New component pages with recipes: Number Input, File Input, Calendar Range, Date Range Input, and Scroll.
- New section in the Utilities guide: the `style` attribute holds `--variables` only. CSS properties belong to utility classes (`h` with `--h`, `[w]` with `--w`), which keep breakpoints, dark mode, states, and the spacing scale working. Don't add `<style>` blocks; use utilities, `cls`/`stl` parts, or `--z-*` variables.
- Recipes and guides used classes that were never defined. They now use real ones: `z-button-sm` → `z-button-small`, `z-text-sm` → `z-text-small`, `z-table-sm` → `z-table-small`, `z-text-muted` → the `color` utility with `--color: var(--z-muted-f)`, and `drop-shadow` → the `filter` utility.
- Removed classes with no styles from recipes: `z-form-controls`, `z-hidden-hover`, `z-visible-toggle`, `z-alert-title`, `z-avatar-image`, `z-badge-muted`, `z-nav-subtitle`.

---

## v0.8.15 — Standalone Kit & Tailwind CSS Guide

> New `kit-standalone.css` for running the Kit alongside Tailwind CSS v4 or other utility libraries. Leftover `destructive` naming is gone.

- **Version:** `v0.8.15`
- **Date:** 2026-12-18

## Highlights

- New `kit-standalone.css`: Kit tokens and components without 0build's reset or utilities.
- New Tailwind CSS guide.
- Removed `.z-label-destructive`; use `.z-label-danger`.

## Standalone Kit

- `dist/css/kit-standalone.css` contains the Kit tokens and components only, for use with Tailwind CSS v4 or another utility library that provides the reset and utilities.
- The Tailwind CSS guide shows the `@theme` color mapping.

## Removed

- `.z-label-destructive`. It referenced tokens that no longer exist, so it never rendered its colors. Use `.z-label-danger`.

## Docs

- New Tailwind CSS guide.
- Button recipes (Width modifiers, Group) used the non-existent `z-button-destructive`; they now use `z-button-danger`.
- The form recipe `02-destructive-modifier` is now `02-danger-modifier`.

---

## v0.8.14 — Rich Text Editor Tokens & Missing Component Tokens

> `z-rte` now honors a radius token and can be themed from `.z-rte`. Badge, nav, tag and the multi-part form fields gain the tokens apps previously had to patch with raw CSS, and one `--z-form-input-bg` now themes every field type.

- **Version:** `v0.8.14`
- **Date:** 2026-12-11

## Highlights

- `z-rte` reads `--z-rte-radius` (default `--z-form-input-radius`). It used to read an undefined `--z-radius`, so its corners were always square.
- Every `--z-rte-*` token can now be set on `.z-rte`; no more reaching into `.ProseMirror`.
- New tokens: `--z-badge-height`, `--z-badge-padding`, `--z-nav-item-gap`, `--z-nav-header-font-size` / `-font-weight` / `-color`, `--z-tag-border-width` / `-color` / `-color-o`.
- `--z-input-tag-bg`, `--z-input-pin-bg`, `--z-kv-field-bg` and `--z-rte-bg` default to `--z-form-input-bg`, which now lives on `:root` so it cascades.

## Rich Text Editor (`z-rte`)

- Radius: the container, header and footer read `--z-rte-radius` (default `--z-form-input-radius`). Without a toolbar, the editable region rounds its top corners instead.
- All base tokens (`--z-rte-editor-*`, `--z-rte-focus-ring-*`, `--z-rte-header-*`, `--z-rte-footer-*`) are declared on `.z-rte`, so setting them there works. Rules that set them on `.z-rte-header`, `.z-rte-footer` or `.ProseMirror` keep working.
- The danger focus ring is now set via `.z-rte.z-form-danger`.
- New `--z-rte-bg` for the editor background.
- rte classes and tokens are now listed in the component docs. `rte.css` and `chart.css` are still served from the same `dist/css/` paths.

> **Warning:** The editor's corners now follow your form radius instead of staying square. Set `--z-rte-radius: 0px` on `.z-rte` to keep the old look.

## New component tokens

- **Badge:** `--z-badge-height` (default `1.25rem`, also the minimum width) and `--z-badge-padding` (default `0 0.375rem`).
- **Nav:** `--z-nav-item-gap` (default `0.5rem`) adds space between an item's icon and label. `--z-nav-header-font-size`, `--z-nav-header-font-weight` and `--z-nav-header-color` style `.z-nav-header` outside dropdowns.
- **Tag:** `--z-tag-border-width` (default `0px`), `--z-tag-border-color` and `--z-tag-border-color-o` draw a border or ring.
- **Field backgrounds:** `--z-input-tag-bg`, `--z-input-pin-bg`, `--z-kv-field-bg` and `--z-rte-bg` all default to `--z-form-input-bg`.

## Behavior changes

- `--z-form-input-bg` moved from the input selectors to `:root`, next to `--z-form-input-radius`. Setting it on an ancestor now themes every field type; presets that set it on `.z-input` still work.
- Nav items with an icon now have an `0.5rem` gap between icon and label. Set `--z-nav-item-gap: 0` to restore the old spacing.
- `.z-nav-header` no longer redeclares its padding and margin, so the dropdown header tokens (`--z-dropdown-nav-header-*`) now apply. Command palette headers shift by about 1px.

## Docs

- `z-input-date`: the display-format recipe lists every format token.
- Introduction: customizing a component means targeting the component element, either with a variant class or a scoped selector, not setting its tokens on an ancestor.

---

## v0.8.12 — Key-Value Editor Redesign & Skeletons

> `z-kv` drops the table markup for a CSS grid, moves the visibility toggle and a new Generate button inside the value field, and makes value generation opt-in via `data-generate`. Breaking for custom `cls` overrides and CSS that targeted the old table structure.

- **Version:** `v0.8.12`
- **Date:** 2026-12-05
- **Breaking changes:** yes

## Highlights

- `z-kv` renders a `div` grid (`z-kv-table`) with ARIA table roles instead of `<table>`/`<tr>`/`<td>`. CSS targeting `.z-kv table`, `tr` or `td` no longer matches.
- Generation is opt-in: add `data-generate` to an `<option>` to get a Generate button. `data-sensitive` alone no longer shows it.
- The visibility toggle and Generate button now sit inside the value field; only the remove button stays in the actions column.
- Default `cls` values changed for most parts; `add-row` and `add-cell` are removed, `field-actions` is new.
- `z-kv`, `z-input-tag` and `z-rte` get built-in CSS skeletons sized from their markup; the manual-height wrapper recipes are removed.
- `z-calendar` always renders 6 weeks and gets a built-in CSS skeleton.

## Key-Value Editor (`z-kv`)

The editor is restructured to keep controls inside the inputs: a three-column grid (key, value, actions) with a value field shell (`z-kv-field`) that carries the input border and focus ring, and hosts the inline Generate and visibility buttons. The data API is unchanged: `data-source`, every `data-*` row attribute, `min`, `max`, `noninsertable` and the `name` binding behave as before.

### Generation is opt-in

In 0.8.11 every `data-sensitive` row rendered a generator button automatically. It now renders only for rows with `data-generate`, which is independent of `data-sensitive`. The button shows visible **Generate** text (i18n `generate-button-text`) and is hidden — not disabled — once the value is non-empty.

```html
<!-- Before (0.8.11): every sensitive row got a generator button automatically -->
<option data-key="API_SECRET" value="" data-sensitive></option>

<!-- After (0.8.12): opt in per row with data-generate -->
<option data-key="API_SECRET" value="" data-sensitive data-generate></option>

<!-- data-generate no longer requires data-sensitive -->
<option data-key="INVITE_CODE" value="" data-generate></option>
```

### Markup changes

- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>` and `<td>` are replaced by `<div>`s with `role="table"`, `row`, `columnheader` and `cell`.
- The add button renders after the grid inside `add-wrapper`, not in a table row.
- `toggle-button` moved from the actions cell into the value field (`field-actions`).
- `random-button` moved from before the input to after it, inside `field-actions`.
- `field-actions` is not rendered when a row has neither a toggle nor a Generate button.
- The actions column header is visually hidden but still exposed to assistive tech.

### `cls` parts

Part names are unchanged except for the removals and the addition below. Default values changed for the parts listed; an override that replaced one of them keeps working, but an override that relied on the old `z-table*` defaults should be updated.

| Part | 0.8.11 default | 0.8.12 default |
| --- | --- | --- |
| `table` | `z-table z-table-divider z-table-responsive` | `z-kv-table` |
| `header-row` | — | `z-kv-header` |
| `header-actions` | `z-table-shrink` | `z-kv-header-actions` (visually hidden) |
| `row` | — | `z-kv-row` |
| `data-key` | — | `z-kv-key` |
| `data-value` | — | `z-kv-value` |
| `data-actions` | `z-table-shrink` | `z-kv-row-actions` |
| `value-wrapper` | `z-kv-value-wrapper` | `z-kv-field` |
| `field-actions` | — (new part) | `z-kv-field-actions` |
| `button` | `z-button z-button-default z-button-icon` | `z-button z-button-ghost z-button-icon` |
| `random-button` | — (fell back to `button`) | `z-button z-button-ghost z-button-xsmall` |
| `toggle-button` | — (fell back to `button`) | `z-button z-button-ghost z-button-icon z-button-xsmall` |
| `remove-button` | `z-button z-button-danger z-button-outline z-button-icon` | `z-button z-button-ghost z-button-icon` |
| `add-button` | `z-button z-button-default` | `z-button z-kv-add-button` (full-width, dashed) |
| `add-row` | table row | removed |
| `add-cell` | table cell | removed |

```html
<!-- Before (0.8.11): table-era overrides -->
<z-kv cls="table: z-table z-table-divider z-table-striped; add-row: my-add-row"></z-kv>

<!-- After (0.8.12): the grid lives on z-kv-table; add-row/add-cell no longer exist -->
<z-kv cls="table: z-kv-table my-grid; add-wrapper: z-kv-add-wrapper my-add"></z-kv>

<!-- Restore the 0.8.11 look for the row buttons -->
<z-kv
  cls="random-button: z-button z-button-default z-button-xsmall;
       remove-button: z-button z-button-danger z-button-outline z-button-icon"
></z-kv>
```

### CSS

- Removed: `.z-kv-value-wrapper` (use `.z-kv-field`).
- Added: `.z-kv-table`, `.z-kv-header`, `.z-kv-header-actions`, `.z-kv-row`, `.z-kv-key`, `.z-kv-value`, `.z-kv-row-actions`, `.z-kv-field`, `.z-kv-field-actions`, `.z-kv-add-button`.
- `.z-kv` now has inner padding (`--z-kv-padding`, default `1.25rem`) and `container-type: inline-size`.
- New variables: `--z-kv-padding`, `--z-kv-row-gap`, `--z-kv-column-gap`, `--z-kv-key-column`, `--z-kv-value-column`, `--z-kv-field-height`, `--z-kv-field-border-color(-o)`, `--z-kv-field-focus-ring-color(-o)`, `--z-kv-field-actions-gap`, `--z-kv-field-actions-padding`, `--z-kv-add-border-color(-o)`.
- Value textareas no longer resize (`resize: none`).
- Below a 32rem container width, the key and remove button share a line and the value field moves underneath.

> **Tip:** Error styling still works through `cls`: `z-form-danger` on `value-input`/`value-textarea` turns the field shell focus ring red.

## Skeletons for autogrowing components

`z-kv`, `z-input-tag` and `z-rte` only grow on user input, so their first-render height is predictable from the light DOM. `skeleton.css` now reserves it before JS upgrades, like `z-select` and `z-input-date`. Remove manual `min-height` wrappers around them.

- `z-kv`: padding, header, one bar per `data-source` option (up to 8, at least `min`), extra height per textarea row (up to 3, assumed 3 lines), and the add bar unless `noninsertable`. Follows the stacked layout below 32rem.
- `z-input-tag`: one line. Preloaded tags that wrap still grow it on mount.
- `z-rte`: toolbar (wrapping like the default toolbar at narrow widths, one row for a custom `toolbar`, none for `toolbar="none"`), a one-line editor and the footer. Initial content sits in an inert `<template>`, so long content still grows it on mount.

## Calendar: fixed 6-week grid and skeleton

`z-calendar` used to render 5 or 6 week rows depending on the month, so its height changed by one row as you navigated and could not be predicted before mount. The grid now always renders 6 weeks, filling the tail with next-month days, and `skeleton.css` reserves the exact height (header, weekday row, 6 weeks) before JS upgrades. The `z-cal-divider` variant is detected from `cls`.

> **Warning:** Months that fit in 5 weeks now show an extra row of next-month days. CSS or tests that counted rows should expect 6.

## Fix: `z-input-pin` skeleton width

The `z-input-pin` skeleton read its cell count from `length` via typed `attr()` in every browser, so where typed `attr()` is unsupported the skeleton fell back to the default width. The override now applies only where it is supported; elsewhere the skeleton assumes 6 cells.

---

## v0.8.11 — UIkit 100% Optional & Built-in Dropdown Stacking

> zUIkit is now 100% optional — every documented component runs on 0build's in-house engine. The `stl` z-index workaround on select and date dropdowns is built in and no longer needed.

- **Version:** `v0.8.11`
- **Date:** 2026-12-05

## Highlights

- UIkit is now 100% optional: every documented component runs on 0build's in-house engine. Legacy zUIkit side-by-side pages keep working by loading the opt-in `retired.css` add-on after `kit.css`.
- The `stl="dropdown: z-index\: 1020"` workaround on `z-select` / `z-input-date` is unnecessary — dropdown stacking is built in. Agents can remove it from existing markup; leaving it in place is harmless.

## UIkit is 100% optional

Every documented component runs on 0build's in-house engine — no UIkit script required. Existing UIkit side-by-side pages can keep the engine by loading the opt-in `retired.css` add-on after `kit.css`; retired dependencies are no longer documented.

### Loading legacy files

The retired engine and stylesheet remain available on the CDN for legacy UIkit-based pages. Both are opt-in: load `retired.min.css` **after** `kit.min.css`, and `uikit.min.js` only if the page still uses the UIkit engine. New projects need neither — use the in-house bundles. This release note is the only place UIkit is mentioned in the docs.

```html
<!-- 0build kit styles (required) -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.11/dist/css/kit.min.css"
/>

<!-- Retired UIkit-era styles (optional — load AFTER kit.min.css) -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.11/dist/css/retired.min.css"
/>

<!-- Retired UIkit behavior engine (optional — legacy pages only) -->
<script src="https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.11/dist/js/uikit.min.js"></script>
```

## Dropdown `z-index` workaround is obsolete

`z-select` and `z-input-date` dropdowns now stack at `1020` by default (themeable via `--z-drop-z-index`). The `stl="dropdown: z-index\: 1020"` attribute is redundant — agents and users can remove it from existing markup. Keeping it changes nothing: the inline value equals the new default.
