# Utilities — Layout

> Display, positioning, insets, overflow, columns, object fit, visibility, and z-index.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/layout.json](https://next.0build.dev/registry/utilities/layout.json)

## Aspect Ratio

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/aspect-ratio.css`, `src/css/constants/aspect-ratio.css`, `src/css/core-components/aspect-ratio.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.aspect` | `aspect-ratio: var(--aspect)` | `--aspect` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.aspect-square` | `aspect-ratio: 1/1` | `utilities` |
| `.aspect-auto` | `aspect-ratio: auto` | `utilities` |
| `.aspect-video` | `aspect-ratio: var(--aspect-video)` | `components` |

## Box Decoration Break

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/box-decoration-break.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.box-decoration-slice` | `-webkit-box-decoration-break: slice`, `box-decoration-break: slice` | `utilities` |
| `.box-decoration-clone` | `-webkit-box-decoration-break: clone`, `box-decoration-break: clone` | `utilities` |

## Box Sizing

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/box-sizing.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.box-border` | `box-sizing: border-box` | `utilities` |
| `.box-content` | `box-sizing: content-box` | `utilities` |

## Break After

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/break-after.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.break-after-auto` | `break-after: auto` | `utilities` |
| `.break-after-avoid` | `break-after: avoid` | `utilities` |
| `.break-after-all` | `break-after: all` | `utilities` |
| `.break-after-avoid-page` | `break-after: avoid-page` | `utilities` |
| `.break-after-page` | `break-after: page` | `utilities` |
| `.break-after-left` | `break-after: left` | `utilities` |
| `.break-after-right` | `break-after: right` | `utilities` |
| `.break-after-column` | `break-after: column` | `utilities` |

## Break Before

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/break-before.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.break-before-auto` | `break-before: auto` | `utilities` |
| `.break-before-avoid` | `break-before: avoid` | `utilities` |
| `.break-before-all` | `break-before: all` | `utilities` |
| `.break-before-avoid-page` | `break-before: avoid-page` | `utilities` |
| `.break-before-page` | `break-before: page` | `utilities` |
| `.break-before-left` | `break-before: left` | `utilities` |
| `.break-before-right` | `break-before: right` | `utilities` |
| `.break-before-column` | `break-before: column` | `utilities` |

## Break Inside

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/break-inside.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.break-inside-auto` | `break-inside: auto` | `utilities` |
| `.break-inside-avoid` | `break-inside: avoid` | `utilities` |
| `.break-inside-avoid-page` | `break-inside: avoid-page` | `utilities` |
| `.break-inside-avoid-column` | `break-inside: avoid-column` | `utilities` |

## Clear

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/clear.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.clear-start` | `clear: inline-start` | `utilities` |
| `.clear-end` | `clear: inline-end` | `utilities` |
| `.clear-left` | `clear: left` | `utilities` |
| `.clear-right` | `clear: right` | `utilities` |
| `.clear-both` | `clear: both` | `utilities` |
| `.clear-none` | `clear: none` | `utilities` |

## Columns

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/columns.css`, `src/css/constants/columns.css`, `src/css/core-components/columns.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.columns` | `columns: var(--columns)` | `--columns` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.columns-auto` | `columns: auto` | `utilities` |
| `.columns-3xs` | `columns: var(--container-3xs)` | `components` |
| `.columns-2xs` | `columns: var(--container-2xs)` | `components` |
| `.columns-xs` | `columns: var(--container-xs)` | `components` |
| `.columns-sm` | `columns: var(--container-sm)` | `components` |
| `.columns-md` | `columns: var(--container-md)` | `components` |
| `.columns-lg` | `columns: var(--container-lg)` | `components` |
| `.columns-xl` | `columns: var(--container-xl)` | `components` |
| `.columns-2xl` | `columns: var(--container-2xl)` | `components` |
| `.columns-3xl` | `columns: var(--container-3xl)` | `components` |
| `.columns-4xl` | `columns: var(--container-4xl)` | `components` |
| `.columns-5xl` | `columns: var(--container-5xl)` | `components` |
| `.columns-6xl` | `columns: var(--container-6xl)` | `components` |
| `.columns-7xl` | `columns: var(--container-7xl)` | `components` |

## Display

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/display.css`

- Uses `.display-{value}` (for example `.display-flex`, `.display-hidden`) to avoid colliding with component or legacy classes.

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.display-block` | `display: block` | `utilities` |
| `.display-inline-block` | `display: inline-block` | `utilities` |
| `.display-inline` | `display: inline` | `utilities` |
| `.display-flex` | `display: flex` | `utilities` |
| `.display-inline-flex` | `display: inline-flex` | `utilities` |
| `.display-table` | `display: table` | `utilities` |
| `.display-inline-table` | `display: inline-table` | `utilities` |
| `.display-table-caption` | `display: table-caption` | `utilities` |
| `.display-table-cell` | `display: table-cell` | `utilities` |
| `.display-table-column` | `display: table-column` | `utilities` |
| `.display-table-column-group` | `display: table-column-group` | `utilities` |
| `.display-table-footer-group` | `display: table-footer-group` | `utilities` |
| `.display-table-header-group` | `display: table-header-group` | `utilities` |
| `.display-table-row-group` | `display: table-row-group` | `utilities` |
| `.display-table-row` | `display: table-row` | `utilities` |
| `.display-flow-root` | `display: flow-root` | `utilities` |
| `.display-grid` | `display: grid` | `utilities` |
| `.display-inline-grid` | `display: inline-grid` | `utilities` |
| `.display-contents` | `display: contents` | `utilities` |
| `.display-list-item` | `display: list-item` | `utilities` |
| `.display-hidden` | `display: none` | `utilities` |

## Float

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/float.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.float-start` | `float: inline-start` | `utilities` |
| `.float-end` | `float: inline-end` | `utilities` |
| `.float-right` | `float: right` | `utilities` |
| `.float-left` | `float: left` | `utilities` |
| `.float-none` | `float: none` | `utilities` |

## Isolation

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/isolation.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.isolate` | `isolation: isolate` | `utilities` |
| `.isolation-auto` | `isolation: auto` | `utilities` |

## Object Fit

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/object-fit.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.object-contain` | `object-fit: contain` | `utilities` |
| `.object-cover` | `object-fit: cover` | `utilities` |
| `.object-fill` | `object-fit: fill` | `utilities` |
| `.object-none` | `object-fit: none` | `utilities` |
| `.object-scale-down` | `object-fit: scale-down` | `utilities` |

## Object Position

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/object-position.css`, `src/css/constants/object-position.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.object-position` | `object-position: var(--object-position)` | `--object-position` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.object-bottom` | `object-position: bottom` | `utilities` |
| `.object-center` | `object-position: center` | `utilities` |
| `.object-left` | `object-position: left` | `utilities` |
| `.object-left-bottom` | `object-position: left bottom` | `utilities` |
| `.object-left-top` | `object-position: left top` | `utilities` |
| `.object-right` | `object-position: right` | `utilities` |
| `.object-right-bottom` | `object-position: right bottom` | `utilities` |
| `.object-right-top` | `object-position: right top` | `utilities` |
| `.object-top` | `object-position: top` | `utilities` |

## Overflow

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/overflow.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.overflow-auto` | `overflow: auto` | `utilities` |
| `.overflow-hidden` | `overflow: hidden` | `utilities` |
| `.overflow-clip` | `overflow: clip` | `utilities` |
| `.overflow-visible` | `overflow: visible` | `utilities` |
| `.overflow-scroll` | `overflow: scroll` | `utilities` |
| `.overflow-x-auto` | `overflow-x: auto` | `utilities` |
| `.overflow-y-auto` | `overflow-y: auto` | `utilities` |
| `.overflow-x-hidden` | `overflow-x: hidden` | `utilities` |
| `.overflow-y-hidden` | `overflow-y: hidden` | `utilities` |
| `.overflow-x-clip` | `overflow-x: clip` | `utilities` |
| `.overflow-y-clip` | `overflow-y: clip` | `utilities` |
| `.overflow-x-visible` | `overflow-x: visible` | `utilities` |
| `.overflow-y-visible` | `overflow-y: visible` | `utilities` |
| `.overflow-x-scroll` | `overflow-x: scroll` | `utilities` |
| `.overflow-y-scroll` | `overflow-y: scroll` | `utilities` |

## Overscroll Behavior

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/overscroll-behavior.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.overscroll-auto` | `overscroll-behavior: auto` | `utilities` |
| `.overscroll-contain` | `overscroll-behavior: contain` | `utilities` |
| `.overscroll-none` | `overscroll-behavior: none` | `utilities` |
| `.overscroll-y-auto` | `overscroll-behavior-y: auto` | `utilities` |
| `.overscroll-y-contain` | `overscroll-behavior-y: contain` | `utilities` |
| `.overscroll-y-none` | `overscroll-behavior-y: none` | `utilities` |
| `.overscroll-x-auto` | `overscroll-behavior-x: auto` | `utilities` |
| `.overscroll-x-contain` | `overscroll-behavior-x: contain` | `utilities` |
| `.overscroll-x-none` | `overscroll-behavior-x: none` | `utilities` |

## Position

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/position.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.static` | `position: static` | `utilities` |
| `.fixed` | `position: fixed` | `utilities` |
| `.absolute` | `position: absolute` | `utilities` |
| `.relative` | `position: relative` | `utilities` |
| `.sticky` | `position: sticky` | `utilities` |

## Inset

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/inset.css`, `src/css/constants/inset.css`

- Value-driven `.inset`, `.inset-x`, and `.inset-y` multiply by `var(--spacing)`; bracketed `.[inset]`, `.[inset-x]`, and `.[inset-y]` accept raw CSS lengths or percentages.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.inset` | `inset: calc(var(--spacing) * var(--inset))` | `--inset` | scaled |
| `.start` | `inset-inline-start: calc(var(--spacing) * var(--start))` | `--start` | scaled |
| `.end` | `inset-inline-end: calc(var(--spacing) * var(--end))` | `--end` | scaled |
| `.inset-x` | `inset-inline: calc(var(--spacing) * var(--inset-x))` | `--inset-x` | scaled |
| `.inset-y` | `inset-block: calc(var(--spacing) * var(--inset-y))` | `--inset-y` | scaled |
| `.[inset]` | `inset: var(--inset)` | `--inset` | — |
| `.[start]` | `inset-inline-start: var(--start)` | `--start` | — |
| `.[end]` | `inset-inline-end: var(--end)` | `--end` | — |
| `.[inset-x]` | `inset-inline: var(--inset-x)` | `--inset-x` | — |
| `.[inset-y]` | `inset-block: var(--inset-y)` | `--inset-y` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.top-full` | `top: 100%` | `utilities` |
| `.top-auto` | `top: auto` | `utilities` |
| `.right-full` | `right: 100%` | `utilities` |
| `.right-auto` | `right: auto` | `utilities` |
| `.bottom-full` | `bottom: 100%` | `utilities` |
| `.bottom-auto` | `bottom: auto` | `utilities` |
| `.left-full` | `left: 100%` | `utilities` |
| `.left-auto` | `left: auto` | `utilities` |
| `.inset-full` | `inset: 100%` | `utilities` |
| `.inset-auto` | `inset: auto` | `utilities` |
| `.inset-x-full` | `inset-inline: 100%` | `utilities` |
| `.inset-y-full` | `inset-block: 100%` | `utilities` |
| `.start-full` | `inset-inline-start: 100%` | `utilities` |
| `.end-full` | `inset-inline-end: 100%` | `utilities` |

## Top

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/top.css`

- `.top` is scaled by `var(--spacing)`; `.[top]` takes a raw CSS length or percentage.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.top` | `top: calc(var(--spacing) * var(--top))` | `--top` | scaled |
| `.[top]` | `top: var(--top)` | `--top` | — |

## Right

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/right.css`

- `.right` is scaled by `var(--spacing)`; `.[right]` takes a raw CSS length or percentage.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.right` | `right: calc(var(--spacing) * var(--right))` | `--right` | scaled |
| `.[right]` | `right: var(--right)` | `--right` | — |

## Bottom

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/bottom.css`

- `.bottom` is scaled by `var(--spacing)`; `.[bottom]` takes a raw CSS length or percentage.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.bottom` | `bottom: calc(var(--spacing) * var(--bottom))` | `--bottom` | scaled |
| `.[bottom]` | `bottom: var(--bottom)` | `--bottom` | — |

## Left

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/left.css`

- `.left` is scaled by `var(--spacing)`; `.[left]` takes a raw CSS length or percentage.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.left` | `left: calc(var(--spacing) * var(--left))` | `--left` | scaled |
| `.[left]` | `left: var(--left)` | `--left` | — |

## Visibility

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/visibility.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.visible` | `visibility: visible` | `utilities` |
| `.invisible` | `visibility: hidden` | `utilities` |
| `.collapse` | `visibility: collapse` | `utilities` |

## Z Index

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/z-index.css`, `src/css/constants/z-index.css`

- `.z` uses the raw integer provided in `--z` (not multiplied by `var(--spacing)`).

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.z` | `z-index: var(--z)` | `--z` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.z-auto` | `z-index: auto` | `utilities` |
