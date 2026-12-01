# Utilities Reference

> Complete reference across 15 categories. For smaller AI context windows, start with [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md).

# Layout

> Display, positioning, insets, overflow, columns, object fit, visibility, and z-index.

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

# Flex & Grid

> Flexbox direction, wrapping, grow/shrink, grid tracks, gaps, alignment, and ordering.

## Align Content

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/align-content.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.content-normal` | `align-content: normal` | `utilities` |
| `.content-center` | `align-content: center` | `utilities` |
| `.content-start` | `align-content: flex-start` | `utilities` |
| `.content-end` | `align-content: flex-end` | `utilities` |
| `.content-between` | `align-content: space-between` | `utilities` |
| `.content-around` | `align-content: space-around` | `utilities` |
| `.content-evenly` | `align-content: space-evenly` | `utilities` |
| `.content-baseline` | `align-content: baseline` | `utilities` |
| `.content-stretch` | `align-content: stretch` | `utilities` |

## Align Items

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/align-items.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.items-start` | `align-items: flex-start` | `utilities` |
| `.items-end` | `align-items: flex-end` | `utilities` |
| `.items-center` | `align-items: center` | `utilities` |
| `.items-stretch` | `align-items: stretch` | `utilities` |
| `.items-baseline` | `align-items: baseline` | `utilities` |
| `.items-end-safe` | `align-items: safe flex-end` | `utilities` |
| `.items-center-safe` | `align-items: safe center` | `utilities` |
| `.items-baseline-last` | `align-items: last baseline` | `utilities` |

## Align Self

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/align-self.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.self-auto` | `align-self: auto` | `utilities` |
| `.self-start` | `align-self: flex-start` | `utilities` |
| `.self-end` | `align-self: flex-end` | `utilities` |
| `.self-center` | `align-self: center` | `utilities` |
| `.self-stretch` | `align-self: stretch` | `utilities` |
| `.self-baseline` | `align-self: baseline` | `utilities` |
| `.self-end-safe` | `align-self: safe flex-end` | `utilities` |
| `.self-center-safe` | `align-self: safe center` | `utilities` |
| `.self-baseline-last` | `align-self: last baseline` | `utilities` |

## Flex

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/flex.css`, `src/css/constants/flex.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.flex` | `flex: var(--flex)` | `--flex` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.flex-1` | `flex: 1 1 0%` | `utilities` |
| `.flex-auto` | `flex: 1 1 auto` | `utilities` |
| `.flex-initial` | `flex: 0 1 auto` | `utilities` |
| `.flex-none` | `flex: none` | `utilities` |

## Flex Basis

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/flex-basis.css`, `src/css/constants/flex-basis.css`, `src/css/core-components/flex-basis.css`

- `.basis` multiplies `--basis` by `var(--spacing)`; `.[basis]` accepts raw lengths or percentages.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.basis` | `flex-basis: calc(var(--spacing) * var(--basis))` | `--basis` | scaled |
| `.[basis]` | `flex-basis: var(--basis)` | `--basis` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.basis-auto` | `flex-basis: auto` | `utilities` |
| `.basis-full` | `flex-basis: 100%` | `utilities` |
| `.basis-3xs` | `flex-basis: var(--container-3xs)` | `components` |
| `.basis-2xs` | `flex-basis: var(--container-2xs)` | `components` |
| `.basis-xs` | `flex-basis: var(--container-xs)` | `components` |
| `.basis-sm` | `flex-basis: var(--container-sm)` | `components` |
| `.basis-md` | `flex-basis: var(--container-md)` | `components` |
| `.basis-lg` | `flex-basis: var(--container-lg)` | `components` |
| `.basis-xl` | `flex-basis: var(--container-xl)` | `components` |
| `.basis-2xl` | `flex-basis: var(--container-2xl)` | `components` |
| `.basis-3xl` | `flex-basis: var(--container-3xl)` | `components` |
| `.basis-4xl` | `flex-basis: var(--container-4xl)` | `components` |
| `.basis-5xl` | `flex-basis: var(--container-5xl)` | `components` |
| `.basis-6xl` | `flex-basis: var(--container-6xl)` | `components` |
| `.basis-7xl` | `flex-basis: var(--container-7xl)` | `components` |

## Flex Direction

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/flex-direction.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.flex-row` | `flex-direction: row` | `utilities` |
| `.flex-row-reverse` | `flex-direction: row-reverse` | `utilities` |
| `.flex-col` | `flex-direction: column` | `utilities` |
| `.flex-col-reverse` | `flex-direction: column-reverse` | `utilities` |

## Flex Grow

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/flex-grow.css`, `src/css/constants/flex-grow.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.grow` | `flex-grow: var(--grow)` | `--grow` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.grow-1` | `flex-grow: 1` | `utilities` |
| `.grow-0` | `flex-grow: 0` | `utilities` |

## Flex Shrink

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/flex-shrink.css`, `src/css/constants/flex-shrink.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.shrink` | `flex-shrink: var(--shrink)` | `--shrink` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.shrink-1` | `flex-shrink: 1` | `utilities` |
| `.shrink-0` | `flex-shrink: 0` | `utilities` |

## Flex Wrap

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/flex-wrap.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.flex-wrap` | `flex-wrap: wrap` | `utilities` |
| `.flex-wrap-reverse` | `flex-wrap: wrap-reverse` | `utilities` |
| `.flex-nowrap` | `flex-wrap: nowrap` | `utilities` |

## Gap

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/gap.css`

- `.gap`, `.gap-x`, and `.gap-y` multiply by `var(--spacing)`; bracketed variants accept raw values.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.gap` | `gap: calc(var(--spacing) * var(--gap))` | `--gap` | scaled |
| `.gap-x` | `column-gap: calc(var(--spacing) * var(--gap-x))` | `--gap-x` | scaled |
| `.gap-y` | `row-gap: calc(var(--spacing) * var(--gap-y))` | `--gap-y` | scaled |
| `.[gap]` | `gap: var(--gap)` | `--gap` | — |
| `.[gap-x]` | `column-gap: var(--gap-x)` | `--gap-x` | — |
| `.[gap-y]` | `row-gap: var(--gap-y)` | `--gap-y` | — |

## Grid Auto Columns

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grid-auto-columns.css`, `src/css/constants/grid-auto-columns.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.auto-cols` | `grid-auto-columns: var(--auto-cols)` | `--auto-cols` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.auto-cols-auto` | `grid-auto-columns: auto` | `utilities` |
| `.auto-cols-min` | `grid-auto-columns: min-content` | `utilities` |
| `.auto-cols-max` | `grid-auto-columns: max-content` | `utilities` |
| `.auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | `utilities` |

## Grid Auto Flow

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/grid-auto-flow.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.grid-flow-row` | `grid-auto-flow: row` | `utilities` |
| `.grid-flow-col` | `grid-auto-flow: column` | `utilities` |
| `.grid-flow-dense` | `grid-auto-flow: dense` | `utilities` |
| `.grid-flow-row-dense` | `grid-auto-flow: row dense` | `utilities` |
| `.grid-flow-col-dense` | `grid-auto-flow: column dense` | `utilities` |

## Grid Auto Rows

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grid-auto-rows.css`, `src/css/constants/grid-auto-rows.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.auto-rows` | `grid-auto-rows: var(--auto-rows)` | `--auto-rows` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.auto-rows-auto` | `grid-auto-rows: auto` | `utilities` |
| `.auto-rows-min` | `grid-auto-rows: min-content` | `utilities` |
| `.auto-rows-max` | `grid-auto-rows: max-content` | `utilities` |
| `.auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | `utilities` |

## Grid Column

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grid-column.css`, `src/css/constants/grid-column.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.col` | `grid-column: var(--col)` | `--col` | — |
| `.col-span` | `grid-column: span var(--col-span) / span var(--col-span)` | `--col-span` | — |
| `.col-start` | `grid-column-start: var(--col-start)` | `--col-start` | — |
| `.col-end` | `grid-column-end: var(--col-end)` | `--col-end` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.col-auto` | `grid-column: auto` | `utilities` |
| `.col-span-full` | `grid-column: 1 / -1` | `utilities` |
| `.col-start-auto` | `grid-column-start: auto` | `utilities` |
| `.col-end-auto` | `grid-column-end: auto` | `utilities` |

## Grid Row

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grid-row.css`, `src/css/constants/grid-row.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.row` | `grid-row: var(--row)` | `--row` | — |
| `.row-span` | `grid-row: span var(--row-span) / span var(--row-span)` | `--row-span` | — |
| `.row-start` | `grid-row-start: var(--row-start)` | `--row-start` | — |
| `.row-end` | `grid-row-end: var(--row-end)` | `--row-end` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.row-auto` | `grid-row: auto` | `utilities` |
| `.row-span-full` | `grid-row: 1 / -1` | `utilities` |
| `.row-start-auto` | `grid-row-start: auto` | `utilities` |
| `.row-end-auto` | `grid-row-end: auto` | `utilities` |

## Grid Template Columns

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grid-template-columns.css`, `src/css/constants/grid-template-columns.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.grid-cols` | `grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr))` | `--grid-cols` | — |
| `.[grid-cols]` | `grid-template-columns: var(--grid-cols)` | `--grid-cols` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.grid-cols-none` | `grid-template-columns: none` | `utilities` |
| `.grid-cols-subgrid` | `grid-template-columns: subgrid` | `utilities` |

## Grid Template Rows

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grid-template-rows.css`, `src/css/constants/grid-template-rows.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.grid-rows` | `grid-template-rows: repeat(var(--grid-rows), minmax(0, 1fr))` | `--grid-rows` | — |
| `.[grid-rows]` | `grid-template-rows: var(--grid-rows)` | `--grid-rows` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.grid-rows-none` | `grid-template-rows: none` | `utilities` |
| `.grid-rows-subgrid` | `grid-template-rows: subgrid` | `utilities` |

## Justify Content

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/justify-content.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.justify-normal` | `justify-content: normal` | `utilities` |
| `.justify-start` | `justify-content: flex-start` | `utilities` |
| `.justify-end` | `justify-content: flex-end` | `utilities` |
| `.justify-center` | `justify-content: center` | `utilities` |
| `.justify-between` | `justify-content: space-between` | `utilities` |
| `.justify-around` | `justify-content: space-around` | `utilities` |
| `.justify-evenly` | `justify-content: space-evenly` | `utilities` |
| `.justify-stretch` | `justify-content: stretch` | `utilities` |
| `.justify-end-safe` | `justify-content: safe flex-end` | `utilities` |
| `.justify-center-safe` | `justify-content: safe center` | `utilities` |
| `.justify-normal` | `justify-content: normal` | `utilities` |

## Justify Items

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/justify-items.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.justify-items-start` | `justify-items: start` | `utilities` |
| `.justify-items-end` | `justify-items: end` | `utilities` |
| `.justify-items-center` | `justify-items: center` | `utilities` |
| `.justify-items-stretch` | `justify-items: stretch` | `utilities` |
| `.justify-items-end-safe` | `justify-items: safe end` | `utilities` |
| `.justify-items-center-safe` | `justify-items: safe center` | `utilities` |
| `.justify-items-normal` | `justify-items: normal` | `utilities` |

## Justify Self

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/justify-self.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.justify-self-auto` | `justify-self: auto` | `utilities` |
| `.justify-self-start` | `justify-self: start` | `utilities` |
| `.justify-self-end` | `justify-self: end` | `utilities` |
| `.justify-self-center` | `justify-self: center` | `utilities` |
| `.justify-self-stretch` | `justify-self: stretch` | `utilities` |
| `.justify-self-end-safe` | `justify-self: safe end` | `utilities` |
| `.justify-self-center-safe` | `justify-self: safe center` | `utilities` |

## Order

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/order.css`, `src/css/constants/order.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.order` | `order: var(--order)` | `--order` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.-order-first` | `order: 9999` | `utilities` |
| `.-order-last` | `order: -9999` | `utilities` |
| `.-order-none` | `order: 0` | `utilities` |
| `.order-first` | `order: -9999` | `utilities` |
| `.order-last` | `order: 9999` | `utilities` |
| `.order-none` | `order: 0` | `utilities` |

## Place Content

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/place-content.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.place-content-center` | `place-content: center` | `utilities` |
| `.place-content-start` | `place-content: start` | `utilities` |
| `.place-content-end` | `place-content: end` | `utilities` |
| `.place-content-between` | `place-content: space-between` | `utilities` |
| `.place-content-around` | `place-content: space-around` | `utilities` |
| `.place-content-evenly` | `place-content: space-evenly` | `utilities` |
| `.place-content-baseline` | `place-content: baseline` | `utilities` |
| `.place-content-stretch` | `place-content: stretch` | `utilities` |
| `.place-content-end-safe` | `place-content: safe end` | `utilities` |
| `.place-content-center-safe` | `place-content: safe center` | `utilities` |

## Place Items

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/place-items.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.place-items-start` | `place-items: start` | `utilities` |
| `.place-items-end` | `place-items: end` | `utilities` |
| `.place-items-center` | `place-items: center` | `utilities` |
| `.place-items-baseline` | `place-items: baseline` | `utilities` |
| `.place-items-stretch` | `place-items: stretch` | `utilities` |
| `.place-items-end-safe` | `place-items: safe end` | `utilities` |
| `.place-items-center-safe` | `place-items: safe center` | `utilities` |

## Place Self

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/place-self.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.place-self-auto` | `place-self: auto` | `utilities` |
| `.place-self-start` | `place-self: start` | `utilities` |
| `.place-self-end` | `place-self: end` | `utilities` |
| `.place-self-center` | `place-self: center` | `utilities` |
| `.place-self-stretch` | `place-self: stretch` | `utilities` |
| `.place-self-end-safe` | `place-self: safe end` | `utilities` |
| `.place-self-center-safe` | `place-self: safe center` | `utilities` |

# Spacing

> Scaled and raw margin, padding, and child spacing utilities.

## Margin

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/margin.css`, `src/css/constants/margin.css`

- Standard `.m*` utilities multiply by `var(--spacing)`; bracketed `.[m*]` utilities accept raw values.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.m` | `margin: calc(var(--spacing) * var(--m))` | `--m` | scaled |
| `.[m]` | `margin: var(--m)` | `--m` | — |
| `.mt` | `margin-top: calc(var(--spacing) * var(--mt))` | `--mt` | scaled |
| `.[mt]` | `margin-top: var(--mt)` | `--mt` | — |
| `.mb` | `margin-bottom: calc(var(--spacing) * var(--mb))` | `--mb` | scaled |
| `.[mb]` | `margin-bottom: var(--mb)` | `--mb` | — |
| `.ml` | `margin-left: calc(var(--spacing) * var(--ml))` | `--ml` | scaled |
| `.[ml]` | `margin-left: var(--ml)` | `--ml` | — |
| `.mr` | `margin-right: calc(var(--spacing) * var(--mr))` | `--mr` | scaled |
| `.[mr]` | `margin-right: var(--mr)` | `--mr` | — |
| `.ms` | `margin-inline-start: calc(var(--spacing) * var(--ms))` | `--ms` | scaled |
| `.[ms]` | `margin-inline-start: var(--ms)` | `--ms` | — |
| `.me` | `margin-inline-end: calc(var(--spacing) * var(--me))` | `--me` | scaled |
| `.[me]` | `margin-inline-end: var(--me)` | `--me` | — |
| `.mx` | `margin-inline: calc(var(--spacing) * var(--mx))` | `--mx` | scaled |
| `.[mx]` | `margin-inline: var(--mx)` | `--mx` | — |
| `.my` | `margin-block: calc(var(--spacing) * var(--my))` | `--my` | scaled |
| `.[my]` | `margin-block: var(--my)` | `--my` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.m-auto` | `margin: auto` | `utilities` |
| `.mt-auto` | `margin-top: auto` | `utilities` |
| `.mb-auto` | `margin-bottom: auto` | `utilities` |
| `.ml-auto` | `margin-left: auto` | `utilities` |
| `.mr-auto` | `margin-right: auto` | `utilities` |
| `.ms-auto` | `margin-inline-start: auto` | `utilities` |
| `.me-auto` | `margin-inline-end: auto` | `utilities` |
| `.mx-auto` | `margin-inline: auto` | `utilities` |
| `.my-auto` | `margin-block: auto` | `utilities` |

## Padding

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/padding.css`

- Standard `.p*` utilities multiply by `var(--spacing)`; bracketed `.[p*]` utilities accept raw values.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.p` | `padding: calc(var(--spacing) * var(--p))` | `--p` | scaled |
| `.[p]` | `padding: var(--p)` | `--p` | — |
| `.pt` | `padding-top: calc(var(--spacing) * var(--pt))` | `--pt` | scaled |
| `.pb` | `padding-bottom: calc(var(--spacing) * var(--pb))` | `--pb` | scaled |
| `.pl` | `padding-left: calc(var(--spacing) * var(--pl))` | `--pl` | scaled |
| `.pr` | `padding-right: calc(var(--spacing) * var(--pr))` | `--pr` | scaled |
| `.ps` | `padding-inline-start: calc(var(--spacing) * var(--ps))` | `--ps` | scaled |
| `.pe` | `padding-inline-end: calc(var(--spacing) * var(--pe))` | `--pe` | scaled |
| `.[pt]` | `padding-top: var(--pt)` | `--pt` | — |
| `.[pb]` | `padding-bottom: var(--pb)` | `--pb` | — |
| `.[pl]` | `padding-left: var(--pl)` | `--pl` | — |
| `.[pr]` | `padding-right: var(--pr)` | `--pr` | — |
| `.[ps]` | `padding-inline-start: var(--ps)` | `--ps` | — |
| `.[pe]` | `padding-inline-end: var(--pe)` | `--pe` | — |
| `.px` | `padding-inline: calc(var(--spacing) * var(--px))` | `--px` | scaled |
| `.py` | `padding-block: calc(var(--spacing) * var(--py))` | `--py` | scaled |
| `.[px]` | `padding-inline: var(--px)` | `--px` | — |
| `.[py]` | `padding-block: var(--py)` | `--py` | — |

## Space

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/space.css`, `src/css/constants/space.css`

- `.space-x` and `.space-y` multiply by `var(--spacing)`; `.[space-x]` and `.[space-y]` accept raw values.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.space-x > :not(:last-child)` | `margin-inline-start: calc( var(--spacing) * var(--space-x) * var(--tw-space-x-reverse) )`, `margin-inline-end: calc( var(--spacing) * var(--space-x) * (1 - var(--tw-space-x-reverse)) )` | `--space-x` | scaled |
| `.[space-x] > :not(:last-child)` | `margin-inline-start: calc(var(--space-x) * var(--tw-space-x-reverse))`, `margin-inline-end: calc(var(--space-x) * (1 - var(--tw-space-x-reverse)))` | `--space-x` | — |
| `.space-y > :not(:last-child)` | `margin-block-start: calc( var(--spacing) * var(--space-y) * var(--tw-space-y-reverse) )`, `margin-block-end: calc( var(--spacing) * var(--space-y) * (1 - var(--tw-space-y-reverse)) )` | `--space-y` | scaled |
| `.[space-y] > :not(:last-child)` | `margin-block-start: calc(var(--space-y) * var(--tw-space-y-reverse))`, `margin-block-end: calc(var(--space-y) * (1 - var(--tw-space-y-reverse)))` | `--space-y` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.space-x-reverse :where(& > :not(:last-child))` | `--tw-space-x-reverse: 1` | `utilities` |
| `.space-y-reverse :where(& > :not(:last-child))` | `--tw-space-y-reverse: 1` | `utilities` |

# Sizing

> Width, height, square size, and min/max dimension utilities.

## Height

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/height.css`, `src/css/constants/height.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.h` | `height: calc(var(--spacing) * var(--h))` | `--h` | scaled |
| `.[h]` | `height: var(--h)` | `--h` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.h-auto` | `height: auto` | `utilities` |
| `.h-full` | `height: 100%` | `utilities` |
| `.h-screen` | `height: 100vh` | `utilities` |
| `.h-dvh` | `height: 100dvh` | `utilities` |
| `.h-dvw` | `height: 100dvw` | `utilities` |
| `.h-lvh` | `height: 100lvh` | `utilities` |
| `.h-lvw` | `height: 100lvw` | `utilities` |
| `.h-svh` | `height: 100svh` | `utilities` |
| `.h-svw` | `height: 100svw` | `utilities` |
| `.h-min` | `height: min-content` | `utilities` |
| `.h-max` | `height: max-content` | `utilities` |
| `.h-fit` | `height: fit-content` | `utilities` |
| `.h-lh` | `height: 1lh` | `utilities` |

## Max Height

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/max-height.css`, `src/css/constants/max-height.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.max-h` | `max-height: calc(var(--spacing) * var(--max-h))` | `--max-h` | scaled |
| `.[max-h]` | `max-height: var(--max-h)` | `--max-h` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.max-h-none` | `max-height: none` | `utilities` |
| `.max-h-full` | `max-height: 100%` | `utilities` |
| `.max-h-screen` | `max-height: 100vh` | `utilities` |
| `.max-h-dvh` | `max-height: 100dvh` | `utilities` |
| `.max-h-dvw` | `max-height: 100dvw` | `utilities` |
| `.max-h-lvh` | `max-height: 100lvh` | `utilities` |
| `.max-h-lvw` | `max-height: 100lvw` | `utilities` |
| `.max-h-svh` | `max-height: 100svh` | `utilities` |
| `.max-h-svw` | `max-height: 100svw` | `utilities` |
| `.max-h-min` | `max-height: min-content` | `utilities` |
| `.max-h-max` | `max-height: max-content` | `utilities` |
| `.max-h-fit` | `max-height: fit-content` | `utilities` |
| `.max-h-lh` | `max-height: 1lh` | `utilities` |

## Max Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/max-width.css`, `src/css/constants/max-width.css`, `src/css/core-components/max-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.max-w` | `max-width: calc(var(--spacing) * var(--max-w))` | `--max-w` | scaled |
| `.[max-w]` | `max-width: var(--max-w)` | `--max-w` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.max-w-full` | `max-width: 100%` | `utilities` |
| `.max-w-screen` | `max-width: 100vw` | `utilities` |
| `.max-w-dvw` | `max-width: 100dvw` | `utilities` |
| `.max-w-dvh` | `max-width: 100dvh` | `utilities` |
| `.max-w-lvw` | `max-width: 100lvw` | `utilities` |
| `.max-w-lvh` | `max-width: 100lvh` | `utilities` |
| `.max-w-svw` | `max-width: 100svw` | `utilities` |
| `.max-w-svh` | `max-width: 100svh` | `utilities` |
| `.max-w-min` | `max-width: min-content` | `utilities` |
| `.max-w-max` | `max-width: max-content` | `utilities` |
| `.max-w-fit` | `max-width: fit-content` | `utilities` |
| `.max-w-none` | `max-width: none` | `utilities` |
| `.max-w-3xs` | `max-width: var(--container-3xs)` | `components` |
| `.max-w-2xs` | `max-width: var(--container-2xs)` | `components` |
| `.max-w-xs` | `max-width: var(--container-xs)` | `components` |
| `.max-w-sm` | `max-width: var(--container-sm)` | `components` |
| `.max-w-md` | `max-width: var(--container-md)` | `components` |
| `.max-w-lg` | `max-width: var(--container-lg)` | `components` |
| `.max-w-xl` | `max-width: var(--container-xl)` | `components` |
| `.max-w-2xl` | `max-width: var(--container-2xl)` | `components` |
| `.max-w-3xl` | `max-width: var(--container-3xl)` | `components` |
| `.max-w-4xl` | `max-width: var(--container-4xl)` | `components` |
| `.max-w-5xl` | `max-width: var(--container-5xl)` | `components` |
| `.max-w-6xl` | `max-width: var(--container-6xl)` | `components` |
| `.max-w-7xl` | `max-width: var(--container-7xl)` | `components` |

## Min Height

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/min-height.css`, `src/css/constants/min-height.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.min-h` | `min-height: calc(var(--spacing) * var(--min-h))` | `--min-h` | scaled |
| `.[min-h]` | `min-height: var(--min-h)` | `--min-h` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.min-h-auto` | `min-height: auto` | `utilities` |
| `.min-h-full` | `min-height: 100%` | `utilities` |
| `.min-h-screen` | `min-height: 100vh` | `utilities` |
| `.min-h-dvh` | `min-height: 100dvh` | `utilities` |
| `.min-h-dvw` | `min-height: 100dvw` | `utilities` |
| `.min-h-lvh` | `min-height: 100lvh` | `utilities` |
| `.min-h-lvw` | `min-height: 100lvw` | `utilities` |
| `.min-h-svh` | `min-height: 100svh` | `utilities` |
| `.min-h-svw` | `min-height: 100svw` | `utilities` |
| `.min-h-min` | `min-height: min-content` | `utilities` |
| `.min-h-max` | `min-height: max-content` | `utilities` |
| `.min-h-fit` | `min-height: fit-content` | `utilities` |
| `.min-h-lh` | `min-height: 1lh` | `utilities` |

## Min Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/min-width.css`, `src/css/constants/min-width.css`, `src/css/core-components/min-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.min-w` | `min-width: calc(var(--spacing) * var(--min-w))` | `--min-w` | scaled |
| `.[min-w]` | `min-width: var(--min-w)` | `--min-w` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.min-w-auto` | `min-width: auto` | `utilities` |
| `.min-w-full` | `min-width: 100%` | `utilities` |
| `.min-w-screen` | `min-width: 100vw` | `utilities` |
| `.min-w-dvw` | `min-width: 100dvw` | `utilities` |
| `.min-w-dvh` | `min-width: 100dvh` | `utilities` |
| `.min-w-lvw` | `min-width: 100lvw` | `utilities` |
| `.min-w-lvh` | `min-width: 100lvh` | `utilities` |
| `.min-w-svw` | `min-width: 100svw` | `utilities` |
| `.min-w-svh` | `min-width: 100svh` | `utilities` |
| `.min-w-min` | `min-width: min-content` | `utilities` |
| `.min-w-max` | `min-width: max-content` | `utilities` |
| `.min-w-fit` | `min-width: fit-content` | `utilities` |
| `.min-w-3xs` | `min-width: var(--container-3xs)` | `components` |
| `.min-w-2xs` | `min-width: var(--container-2xs)` | `components` |
| `.min-w-xs` | `min-width: var(--container-xs)` | `components` |
| `.min-w-sm` | `min-width: var(--container-sm)` | `components` |
| `.min-w-md` | `min-width: var(--container-md)` | `components` |
| `.min-w-lg` | `min-width: var(--container-lg)` | `components` |
| `.min-w-xl` | `min-width: var(--container-xl)` | `components` |
| `.min-w-2xl` | `min-width: var(--container-2xl)` | `components` |
| `.min-w-3xl` | `min-width: var(--container-3xl)` | `components` |
| `.min-w-4xl` | `min-width: var(--container-4xl)` | `components` |
| `.min-w-5xl` | `min-width: var(--container-5xl)` | `components` |
| `.min-w-6xl` | `min-width: var(--container-6xl)` | `components` |
| `.min-w-7xl` | `min-width: var(--container-7xl)` | `components` |

## Size

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/size.css`, `src/css/constants/size.css`

- `.size` multiplies `--size` by `var(--spacing)` for both width and height; `.[size]` accepts raw values.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.size` | `width: calc(var(--spacing) * var(--size))`, `height: calc(var(--spacing) * var(--size))` | `--size` | scaled |
| `.[size]` | `width: var(--size)`, `height: var(--size)` | `--size` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.size-auto` | `width: auto`, `height: auto` | `utilities` |
| `.size-full` | `width: 100%`, `height: 100%` | `utilities` |
| `.size-dvw` | `width: 100dvw`, `height: 100dvw` | `utilities` |
| `.size-dvh` | `width: 100dvh`, `height: 100dvh` | `utilities` |
| `.size-lvw` | `width: 100lvw`, `height: 100lvw` | `utilities` |
| `.size-lvh` | `width: 100lvh`, `height: 100lvh` | `utilities` |
| `.size-svw` | `width: 100svw`, `height: 100svw` | `utilities` |
| `.size-svh` | `width: 100svh`, `height: 100svh` | `utilities` |
| `.size-min` | `width: min-content`, `height: min-content` | `utilities` |
| `.size-max` | `width: max-content`, `height: max-content` | `utilities` |
| `.size-fit` | `width: fit-content`, `height: fit-content` | `utilities` |

## Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/width.css`, `src/css/constants/width.css`, `src/css/core-components/width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.w` | `width: calc(var(--spacing) * var(--w))` | `--w` | scaled |
| `.[w]` | `width: var(--w)` | `--w` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.w-auto` | `width: auto` | `utilities` |
| `.w-full` | `width: 100%` | `utilities` |
| `.w-screen` | `width: 100vw` | `utilities` |
| `.w-dvw` | `width: 100dvw` | `utilities` |
| `.w-dvh` | `width: 100dvh` | `utilities` |
| `.w-lvw` | `width: 100lvw` | `utilities` |
| `.w-lvh` | `width: 100lvh` | `utilities` |
| `.w-svw` | `width: 100svw` | `utilities` |
| `.w-svh` | `width: 100svh` | `utilities` |
| `.w-min` | `width: min-content` | `utilities` |
| `.w-max` | `width: max-content` | `utilities` |
| `.w-fit` | `width: fit-content` | `utilities` |
| `.w-3xs` | `width: var(--container-3xs)` | `components` |
| `.w-2xs` | `width: var(--container-2xs)` | `components` |
| `.w-xs` | `width: var(--container-xs)` | `components` |
| `.w-sm` | `width: var(--container-sm)` | `components` |
| `.w-md` | `width: var(--container-md)` | `components` |
| `.w-lg` | `width: var(--container-lg)` | `components` |
| `.w-xl` | `width: var(--container-xl)` | `components` |
| `.w-2xl` | `width: var(--container-2xl)` | `components` |
| `.w-3xl` | `width: var(--container-3xl)` | `components` |
| `.w-4xl` | `width: var(--container-4xl)` | `components` |
| `.w-5xl` | `width: var(--container-5xl)` | `components` |
| `.w-6xl` | `width: var(--container-6xl)` | `components` |
| `.w-7xl` | `width: var(--container-7xl)` | `components` |

# Typography

> Font family, size, weight, text color, decoration, alignment, wrapping, and list styles.

## Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/color.css`

- Supports `dark:` for dark mode and `/o` opacity variants via `color-opacity`.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.color` | `color: var(--color)` | `--color` | — |
| `.dark:color` | `color: var(--dark-color)` | `--dark-color` | dark |

## Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.color/o` | `color: color-mix(in oklab, var(--color) var(--color-o, 100%), transparent)` | `--color`, `--color-o` | /o |
| `.dark:color/o` | `color: color-mix( in oklab, var(--dark-color) var(--dark-color-o, 100%), transparent )` | `--dark-color`, `--dark-color-o` | dark, /o |

## Content

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/content.css`, `src/css/constants/content.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.content-before::before` | `content: var(--content-before, '')` | `--content-before` | — |
| `.content-after::after` | `content: var(--content-after, '')` | `--content-after` | — |
| `.dark:content-before::before` | `content: var(--dark-content-before, '')` | `--dark-content-before` | dark |
| `.dark:content-after::after` | `content: var(--dark-content-after, '')` | `--dark-content-after` | dark |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.content-none` | `content: none` | `utilities` |

## Font Family

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/font-family.css`, `src/css/core-components/font-family.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.font-family` | `font-family: var(--font-family)` | `--font-family` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.font-mono` | `font-family: var(--font-family-mono)` | `components` |
| `.font-sans` | `font-family: var(--font-family-sans)` | `components` |
| `.font-serif` | `font-family: var(--font-family-serif)` | `components` |

## Font Size

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/font-size.css`, `src/css/core-components/font-size.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.font-size` | `font-size: var(--font-size)` | `--font-size` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.text-xs` | `font-size: var(--font-size-xs)`, `line-height: var(--font-size-xs--line-height)` | `components` |
| `.text-sm` | `font-size: var(--font-size-sm)`, `line-height: var(--font-size-sm--line-height)` | `components` |
| `.text-base` | `font-size: var(--font-size-base)`, `line-height: var(--font-size-base--line-height)` | `components` |
| `.text-lg` | `font-size: var(--font-size-lg)`, `line-height: var(--font-size-lg--line-height)` | `components` |
| `.text-xl` | `font-size: var(--font-size-xl)`, `line-height: var(--font-size-xl--line-height)` | `components` |
| `.text-2xl` | `font-size: var(--font-size-2xl)`, `line-height: var(--font-size-2xl--line-height)` | `components` |
| `.text-3xl` | `font-size: var(--font-size-3xl)`, `line-height: var(--font-size-3xl--line-height)` | `components` |
| `.text-4xl` | `font-size: var(--font-size-4xl)`, `line-height: var(--font-size-4xl--line-height)` | `components` |
| `.text-5xl` | `font-size: var(--font-size-5xl)`, `line-height: var(--font-size-5xl--line-height)` | `components` |
| `.text-6xl` | `font-size: var(--font-size-6xl)`, `line-height: var(--font-size-6xl--line-height)` | `components` |
| `.text-7xl` | `font-size: var(--font-size-7xl)`, `line-height: var(--font-size-7xl--line-height)` | `components` |
| `.text-8xl` | `font-size: var(--font-size-8xl)`, `line-height: var(--font-size-8xl--line-height)` | `components` |
| `.text-9xl` | `font-size: var(--font-size-9xl)`, `line-height: var(--font-size-9xl--line-height)` | `components` |

## Font Smoothing

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/font-smoothing.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.antialiased` | `-webkit-font-smoothing: antialiased`, `-moz-osx-font-smoothing: grayscale` | `utilities` |
| `.subpixel-antialiased` | `-webkit-font-smoothing: auto`, `-moz-osx-font-smoothing: auto` | `utilities` |

## Font Style

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/font-style.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.italic` | `font-style: italic` | `utilities` |
| `.not-italic` | `font-style: normal` | `utilities` |

## Font Variant Numeric

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/font-variant-numeric.css`, `src/css/core-components/font-variant-numeric.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.normal-nums` | `font-variant-numeric: normal` | `utilities` |
| `.ordinal` | `--tw-ordinal: ordinal`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.slashed-zero` | `--tw-slashed-zero: slashed-zero`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.lining-nums` | `--tw-numeric-figure: lining-nums`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.oldstyle-nums` | `--tw-numeric-figure: oldstyle-nums`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.proportional-nums` | `--tw-numeric-spacing: proportional-nums`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.tabular-nums` | `--tw-numeric-spacing: tabular-nums`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.diagonal-fractions` | `--tw-numeric-fraction: diagonal-fractions`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |
| `.stacked-fractions` | `--tw-numeric-fraction: stacked-fractions`, `font-variant-numeric: var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)` | `components` |

## Font Weight

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/font-weight.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.font-black` | `font-weight: 900` | `utilities` |
| `.font-bold` | `font-weight: 700` | `utilities` |
| `.font-extrabold` | `font-weight: 800` | `utilities` |
| `.font-extralight` | `font-weight: 200` | `utilities` |
| `.font-light` | `font-weight: 300` | `utilities` |
| `.font-medium` | `font-weight: 500` | `utilities` |
| `.font-normal` | `font-weight: 400` | `utilities` |
| `.font-semibold` | `font-weight: 600` | `utilities` |
| `.font-thin` | `font-weight: 100` | `utilities` |

## Hyphens

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/hyphens.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.hyphens-none` | `-webkit-hyphens: none`, `hyphens: none` | `utilities` |
| `.hyphens-manual` | `-webkit-hyphens: manual`, `hyphens: manual` | `utilities` |
| `.hyphens-auto` | `-webkit-hyphens: auto`, `hyphens: auto` | `utilities` |

## Letter Spacing

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/letter-spacing.css`, `src/css/constants/letter-spacing.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.tracking` | `letter-spacing: var(--tracking)` | `--tracking` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.-tracking-normal` | `letter-spacing: -0em` | `utilities` |
| `.-tracking-tight` | `letter-spacing: 0.025em` | `utilities` |
| `.-tracking-tighter` | `letter-spacing: 0.05em` | `utilities` |
| `.-tracking-wide` | `letter-spacing: -0.025em` | `utilities` |
| `.-tracking-wider` | `letter-spacing: -0.05em` | `utilities` |
| `.-tracking-widest` | `letter-spacing: -0.1em` | `utilities` |
| `.tracking-normal` | `letter-spacing: 0em` | `utilities` |
| `.tracking-tight` | `letter-spacing: -0.025em` | `utilities` |
| `.tracking-tighter` | `letter-spacing: -0.05em` | `utilities` |
| `.tracking-wide` | `letter-spacing: 0.025em` | `utilities` |
| `.tracking-wider` | `letter-spacing: 0.05em` | `utilities` |
| `.tracking-widest` | `letter-spacing: 0.1em` | `utilities` |

## Line Clamp

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/line-clamp.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.line-clamp-1` | `overflow: hidden`, `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 1` | `utilities` |
| `.line-clamp-2` | `overflow: hidden`, `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 2` | `utilities` |
| `.line-clamp-3` | `overflow: hidden`, `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 3` | `utilities` |
| `.line-clamp-4` | `overflow: hidden`, `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 4` | `utilities` |
| `.line-clamp-5` | `overflow: hidden`, `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 5` | `utilities` |
| `.line-clamp-6` | `overflow: hidden`, `display: -webkit-box`, `-webkit-box-orient: vertical`, `-webkit-line-clamp: 6` | `utilities` |
| `.line-clamp-none` | `overflow: visible`, `display: block`, `-webkit-box-orient: horizontal`, `-webkit-line-clamp: none` | `utilities` |

## Line Height

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/line-height.css`, `src/css/constants/line-height.css`

- `.leading` multiplies `--leading` by `var(--spacing)`; `.[leading]` takes a raw unitless or length value.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.leading` | `line-height: calc(var(--spacing) * var(--leading))` | `--leading` | scaled |
| `.[leading]` | `line-height: var(--leading)` | `--leading` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.leading-loose` | `line-height: 2` | `utilities` |
| `.leading-none` | `line-height: 1` | `utilities` |
| `.leading-normal` | `line-height: 1.5` | `utilities` |
| `.leading-relaxed` | `line-height: 1.625` | `utilities` |
| `.leading-snug` | `line-height: 1.375` | `utilities` |
| `.leading-tight` | `line-height: 1.25` | `utilities` |

## List Style Image

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/list-style-image.css`, `src/css/constants/list-style-image.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.list-image` | `list-style-image: var(--list-image)` | `--list-image` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.list-image-none` | `list-style-image: none` | `utilities` |

## List Style Position

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/list-style-position.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.list-inside` | `list-style-position: inside` | `utilities` |
| `.list-outside` | `list-style-position: outside` | `utilities` |

## List Style Type

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/list-style-type.css`, `src/css/constants/list-style-type.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.list` | `list-style-type: var(--list)` | `--list` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.list-decimal` | `list-style-type: decimal` | `utilities` |
| `.list-disc` | `list-style-type: disc` | `utilities` |
| `.list-none` | `list-style-type: none` | `utilities` |

## Overflow Wrap

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/overflow-wrap.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.wrap-break-word` | `overflow-wrap: break-word` | `utilities` |
| `.wrap-anywhere` | `overflow-wrap: anywhere` | `utilities` |
| `.wrap-normal` | `overflow-wrap: normal` | `utilities` |

## Text Align

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/text-align.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.text-left` | `text-align: left` | `utilities` |
| `.text-center` | `text-align: center` | `utilities` |
| `.text-right` | `text-align: right` | `utilities` |
| `.text-justify` | `text-align: justify` | `utilities` |
| `.text-start` | `text-align: start` | `utilities` |
| `.text-end` | `text-align: end` | `utilities` |

## Text Decoration Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/text-decoration-color.css`, `src/css/constants/text-decoration-color.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.decoration` | `text-decoration-color: var(--decoration)` | `--decoration` | — |
| `.dark:decoration` | `text-decoration-color: var(--dark-decoration)` | `--dark-decoration` | dark |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.decoration-inherit` | `text-decoration-color: inherit` | `utilities` |
| `.decoration-current` | `text-decoration-color: currentColor` | `utilities` |
| `.decoration-transparent` | `text-decoration-color: transparent` | `utilities` |

## Text Decoration Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/text-decoration-color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.decoration/o` | `text-decoration-color: color-mix( in oklab, var(--decoration) var(--decoration-o, 100%), transparent )` | `--decoration`, `--decoration-o` | /o |
| `.dark:decoration/o` | `text-decoration-color: color-mix( in oklab, var(--dark-decoration) var(--dark-decoration-o, 100%), transparent )` | `--dark-decoration`, `--dark-decoration-o` | dark, /o |

## Text Decoration Line

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/text-decoration-line.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.underline` | `text-decoration-line: underline` | `utilities` |
| `.overline` | `text-decoration-line: overline` | `utilities` |
| `.line-through` | `text-decoration-line: line-through` | `utilities` |
| `.no-underline` | `text-decoration-line: none` | `utilities` |

## Text Decoration Style

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/text-decoration-style.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.decoration-solid` | `text-decoration-style: solid` | `utilities` |
| `.decoration-double` | `text-decoration-style: double` | `utilities` |
| `.decoration-dotted` | `text-decoration-style: dotted` | `utilities` |
| `.decoration-dashed` | `text-decoration-style: dashed` | `utilities` |
| `.decoration-wavy` | `text-decoration-style: wavy` | `utilities` |

## Text Decoration Thickness

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/text-decoration-thickness.css`, `src/css/constants/text-decoration-thickness.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.decoration-thickness` | `text-decoration-thickness: var(--decoration-thickness)` | `--decoration-thickness` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.decoration-from-font` | `text-decoration-thickness: from-font` | `utilities` |
| `.decoration-auto` | `text-decoration-thickness: auto` | `utilities` |

## Text Indent

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/text-indent.css`

- `.indent` multiplies `--indent` by `var(--spacing)`; `.[indent]` accepts raw values.

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.indent` | `text-indent: calc(var(--spacing) * var(--indent))` | `--indent` | scaled |
| `.[indent]` | `text-indent: var(--indent)` | `--indent` | — |

## Text Overflow

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/text-overflow.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.truncate` | `overflow: hidden`, `text-overflow: ellipsis`, `white-space: nowrap` | `utilities` |
| `.text-ellipsis` | `text-overflow: ellipsis` | `utilities` |
| `.text-clip` | `text-overflow: clip` | `utilities` |

## Text Transform

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/text-transform.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.uppercase` | `text-transform: uppercase` | `utilities` |
| `.lowercase` | `text-transform: lowercase` | `utilities` |
| `.capitalize` | `text-transform: capitalize` | `utilities` |
| `.normal-case` | `text-transform: none` | `utilities` |

## Text Underline Offset

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/text-underline-offset.css`, `src/css/constants/text-underline-offset.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.underline-offset` | `text-underline-offset: var(--underline-offset)` | `--underline-offset` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.underline-offset-auto` | `text-underline-offset: auto` | `utilities` |

## Text Wrap

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/text-wrap.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.text-wrap` | `text-wrap: wrap` | `utilities` |
| `.text-nowrap` | `text-wrap: nowrap` | `utilities` |
| `.text-balance` | `text-wrap: balance` | `utilities` |
| `.text-pretty` | `text-wrap: pretty` | `utilities` |

## Vertical Align

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/vertical-align.css`, `src/css/constants/vertical-align.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.align` | `vertical-align: var(--align)` | `--align` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.align-baseline` | `vertical-align: baseline` | `utilities` |
| `.align-top` | `vertical-align: top` | `utilities` |
| `.align-middle` | `vertical-align: middle` | `utilities` |
| `.align-bottom` | `vertical-align: bottom` | `utilities` |
| `.align-text-top` | `vertical-align: text-top` | `utilities` |
| `.align-text-bottom` | `vertical-align: text-bottom` | `utilities` |
| `.align-sub` | `vertical-align: sub` | `utilities` |
| `.align-super` | `vertical-align: super` | `utilities` |

## White Space

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/white-space.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.whitespace-normal` | `white-space: normal` | `utilities` |
| `.whitespace-nowrap` | `white-space: nowrap` | `utilities` |
| `.whitespace-pre` | `white-space: pre` | `utilities` |
| `.whitespace-pre-line` | `white-space: pre-line` | `utilities` |
| `.whitespace-pre-wrap` | `white-space: pre-wrap` | `utilities` |
| `.whitespace-break-spaces` | `white-space: break-spaces` | `utilities` |

## Word Break

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/word-break.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.break-normal` | `overflow-wrap: normal`, `word-break: normal` | `utilities` |
| `.break-words` | `overflow-wrap: break-word` | `utilities` |
| `.break-all` | `word-break: break-all` | `utilities` |
| `.break-keep` | `word-break: keep-all` | `utilities` |

# Backgrounds

> Background colors, opacity mixes, gradients, images, attachment, clip, origin, position, repeat, and size.

## Background Attachment

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/background-attachment.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-fixed` | `background-attachment: fixed` | `utilities` |
| `.bg-local` | `background-attachment: local` | `utilities` |
| `.bg-scroll` | `background-attachment: scroll` | `utilities` |

## Background Blend Mode

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/background-blend-mode.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-blend-normal` | `background-blend-mode: normal` | `utilities` |
| `.bg-blend-multiply` | `background-blend-mode: multiply` | `utilities` |
| `.bg-blend-screen` | `background-blend-mode: screen` | `utilities` |
| `.bg-blend-overlay` | `background-blend-mode: overlay` | `utilities` |
| `.bg-blend-darken` | `background-blend-mode: darken` | `utilities` |
| `.bg-blend-lighten` | `background-blend-mode: lighten` | `utilities` |
| `.bg-blend-color-dodge` | `background-blend-mode: color-dodge` | `utilities` |
| `.bg-blend-color-burn` | `background-blend-mode: color-burn` | `utilities` |
| `.bg-blend-hard-light` | `background-blend-mode: hard-light` | `utilities` |
| `.bg-blend-soft-light` | `background-blend-mode: soft-light` | `utilities` |
| `.bg-blend-difference` | `background-blend-mode: difference` | `utilities` |
| `.bg-blend-exclusion` | `background-blend-mode: exclusion` | `utilities` |
| `.bg-blend-hue` | `background-blend-mode: hue` | `utilities` |
| `.bg-blend-saturation` | `background-blend-mode: saturation` | `utilities` |
| `.bg-blend-color` | `background-blend-mode: color` | `utilities` |
| `.bg-blend-luminosity` | `background-blend-mode: luminosity` | `utilities` |

## Background Clip

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/background-clip.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-clip-border` | `background-clip: border-box` | `utilities` |
| `.bg-clip-padding` | `background-clip: padding-box` | `utilities` |
| `.bg-clip-content` | `background-clip: content-box` | `utilities` |
| `.bg-clip-text` | `background-clip: text` | `utilities` |

## Background Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/background-color.css`

- Supports `dark:` and `/o` opacity variants (`background-color-opacity`).

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.bg` | `background-color: var(--bg)` | `--bg` | — |
| `.dark:bg` | `background-color: var(--dark-bg)` | `--dark-bg` | dark |

## Background Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/background-color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.bg/o` | `background-color: color-mix( in oklab, var(--bg) var(--bg-o, 100%), transparent )` | `--bg`, `--bg-o` | /o |
| `.dark:bg/o` | `background-color: color-mix( in oklab, var(--dark-bg) var(--dark-bg-o, 100%), transparent )` | `--dark-bg`, `--dark-bg-o` | dark, /o |

## Background Image

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/background-image.css`, `src/css/constants/background-image.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.bg-image` | `background-image: var(--bg-image)` | `--bg-image` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-image-none` | `background-image: none` | `utilities` |

## Background Origin

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/background-origin.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-origin-border` | `background-origin: border-box` | `utilities` |
| `.bg-origin-padding` | `background-origin: padding-box` | `utilities` |
| `.bg-origin-content` | `background-origin: content-box` | `utilities` |

## Background Position

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/background-position.css`, `src/css/constants/background-position.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.bg-position` | `background-position: var(--bg-position)` | `--bg-position` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-top-left` | `background-position: top left` | `utilities` |
| `.bg-top` | `background-position: top` | `utilities` |
| `.bg-top-right` | `background-position: top right` | `utilities` |
| `.bg-left` | `background-position: left` | `utilities` |
| `.bg-center` | `background-position: center` | `utilities` |
| `.bg-right` | `background-position: right` | `utilities` |
| `.bg-bottom-left` | `background-position: bottom left` | `utilities` |
| `.bg-bottom` | `background-position: bottom` | `utilities` |
| `.bg-bottom-right` | `background-position: bottom right` | `utilities` |

## Background Repeat

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/background-repeat.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-repeat` | `background-repeat: repeat` | `utilities` |
| `.bg-repeat-x` | `background-repeat: repeat-x` | `utilities` |
| `.bg-repeat-y` | `background-repeat: repeat-y` | `utilities` |
| `.bg-repeat-space` | `background-repeat: space` | `utilities` |
| `.bg-repeat-round` | `background-repeat: round` | `utilities` |
| `.bg-no-repeat` | `background-repeat: no-repeat` | `utilities` |

## Background Size

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/background-size.css`, `src/css/constants/background-size.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.bg-size` | `background-size: var(--bg-size)` | `--bg-size` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.bg-auto` | `background-size: auto` | `utilities` |
| `.bg-cover` | `background-size: cover` | `utilities` |
| `.bg-contain` | `background-size: contain` | `utilities` |

## Gradient

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/gradient.css`, `src/css/constants/gradient.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.linear` | `--tw-gradient-position: var(--linear, in oklab)`, `background-image: linear-gradient(var(--tw-gradient-stops))` | `--linear` | — |
| `.radial` | `--tw-gradient-position: var(--radial, in oklab)`, `background-image: radial-gradient(var(--tw-gradient-stops))` | `--radial` | — |
| `.conic` | `--tw-gradient-position: var(--conic, in oklab)`, `background-image: conic-gradient(var(--tw-gradient-stops))` | `--conic` | — |
| `.from-position` | `--tw-gradient-from-position: var(--from-position)` | `--from-position` | — |
| `.from` | `--tw-gradient-from: var(--from)`, `--tw-gradient-stops: var( --tw-gradient-from-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-from) var(--tw-gradient-from-position) )` | `--from` | — |
| `.dark:from` | `--tw-gradient-from: var(--dark-from)`, `--tw-gradient-stops: var( --tw-gradient-from-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-from) var(--tw-gradient-from-position) )` | `--dark-from` | dark |
| `.from/o` | `--tw-gradient-from: color-mix( in oklab, var(--from) var(--from-o, 100%), transparent )`, `--tw-gradient-stops: var( --tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position) )` | `--from`, `--from-o` | /o |
| `.dark:from/o` | `--tw-gradient-from: color-mix( in oklab, var(--dark-from) var(--dark-from-o, 100%), transparent )`, `--tw-gradient-stops: var( --tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position) )` | `--dark-from`, `--dark-from-o` | dark, /o |
| `.via` | `--tw-gradient-via: var(--via)`, `--tw-gradient-via-stops: var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)`, `--tw-gradient-stops: var(--tw-gradient-via-stops)` | `--via` | — |
| `.dark:via` | `--tw-gradient-via: var(--dark-via)`, `--tw-gradient-via-stops: var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)`, `--tw-gradient-stops: var(--tw-gradient-via-stops)` | `--dark-via` | dark |
| `.via/o` | `--tw-gradient-via: color-mix( in oklab, var(--via) var(--via-o, 100%), transparent )`, `--tw-gradient-via-stops: var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)`, `--tw-gradient-stops: var(--tw-gradient-via-stops)` | `--via`, `--via-o` | /o |
| `.dark:via/o` | `--tw-gradient-via: color-mix( in oklab, var(--dark-via) var(--dark-via-o, 100%), transparent )`, `--tw-gradient-via-stops: var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)`, `--tw-gradient-stops: var(--tw-gradient-via-stops)` | `--dark-via`, `--dark-via-o` | dark, /o |
| `.via-position` | `--tw-gradient-via-position: var(--via-position)` | `--via-position` | — |
| `.to` | `--tw-gradient-to: var(--to)`, `--tw-gradient-stops: var( --tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position) )` | `--to` | — |
| `.dark:to` | `--tw-gradient-to: var(--dark-to)`, `--tw-gradient-stops: var( --tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position) )` | `--dark-to` | dark |
| `.to/o` | `--tw-gradient-to: color-mix( in oklab, var(--to) var(--to-o, 100%), transparent )`, `--tw-gradient-stops: var( --tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position) )` | `--to`, `--to-o` | /o |
| `.dark:to/o` | `--tw-gradient-to: color-mix( in oklab, var(--dark-to) var(--dark-to-o, 100%), transparent )`, `--tw-gradient-stops: var( --tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position) )` | `--dark-to`, `--dark-to-o` | dark, /o |
| `.to-position` | `--tw-gradient-to-position: var(--to-position)` | `--to-position` | — |
| `.gradient-position` | `--tw-gradient-position: var(--gradient-position, in oklab)` | `--gradient-position` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.linear-to-t` | `--tw-gradient-position: to top in oklab` | `utilities` |
| `.linear-to-tr` | `--tw-gradient-position: to top right in oklab` | `utilities` |
| `.linear-to-r` | `--tw-gradient-position: to right in oklab` | `utilities` |
| `.linear-to-br` | `--tw-gradient-position: to bottom right in oklab` | `utilities` |
| `.linear-to-b` | `--tw-gradient-position: to bottom in oklab` | `utilities` |
| `.linear-to-bl` | `--tw-gradient-position: to bottom left in oklab` | `utilities` |
| `.linear-to-l` | `--tw-gradient-position: to left in oklab` | `utilities` |
| `.linear-to-tl` | `--tw-gradient-position: to top left in oklab` | `utilities` |

# Borders

> Border radius, width, color, style, dividers, and outline utilities.

## Border Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/border-color.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.border` | `border-color: var(--border)` | `--border` | — |
| `.dark:border` | `border-color: var(--dark-border)` | `--dark-border` | dark |
| `.border-t` | `border-top-color: var(--border-t)` | `--border-t` | — |
| `.dark:border-t` | `border-top-color: var(--dark-border-t)` | `--dark-border-t` | dark |
| `.border-r` | `border-right-color: var(--border-r)` | `--border-r` | — |
| `.dark:border-r` | `border-right-color: var(--dark-border-r)` | `--dark-border-r` | dark |
| `.border-b` | `border-bottom-color: var(--border-b)` | `--border-b` | — |
| `.dark:border-b` | `border-bottom-color: var(--dark-border-b)` | `--dark-border-b` | dark |
| `.border-l` | `border-left-color: var(--border-l)` | `--border-l` | — |
| `.dark:border-l` | `border-left-color: var(--dark-border-l)` | `--dark-border-l` | dark |
| `.border-s` | `border-inline-start-color: var(--border-s)` | `--border-s` | — |
| `.dark:border-s` | `border-inline-start-color: var(--dark-border-s)` | `--dark-border-s` | dark |
| `.border-e` | `border-inline-end-color: var(--border-e)` | `--border-e` | — |
| `.dark:border-e` | `border-inline-end-color: var(--dark-border-e)` | `--dark-border-e` | dark |
| `.border-x` | `border-inline-color: var(--border-x)` | `--border-x` | — |
| `.dark:border-x` | `border-inline-color: var(--dark-border-x)` | `--dark-border-x` | dark |
| `.border-y` | `border-block-color: var(--border-y)` | `--border-y` | — |
| `.dark:border-y` | `border-block-color: var(--dark-border-y)` | `--dark-border-y` | dark |

## Border Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/border-color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.border/o` | `border-color: color-mix( in oklab, var(--border) var(--border-o, 100%), transparent )` | `--border`, `--border-o` | /o |
| `.dark:border/o` | `border-color: color-mix( in oklab, var(--dark-border) var(--dark-border-o, 100%), transparent )` | `--dark-border`, `--dark-border-o` | dark, /o |
| `.border-t/o` | `border-top-color: color-mix( in oklab, var(--border-t) var(--border-t-o, 100%), transparent )` | `--border-t`, `--border-t-o` | /o |
| `.dark:border-t/o` | `border-top-color: color-mix( in oklab, var(--dark-border-t) var(--dark-border-t-o, 100%), transparent )` | `--dark-border-t`, `--dark-border-t-o` | dark, /o |
| `.border-r/o` | `border-right-color: color-mix( in oklab, var(--border-r) var(--border-r-o, 100%), transparent )` | `--border-r`, `--border-r-o` | /o |
| `.dark:border-r/o` | `border-right-color: color-mix( in oklab, var(--dark-border-r) var(--dark-border-r-o, 100%), transparent )` | `--dark-border-r`, `--dark-border-r-o` | dark, /o |
| `.border-b/o` | `border-bottom-color: color-mix( in oklab, var(--border-b) var(--border-b-o, 100%), transparent )` | `--border-b`, `--border-b-o` | /o |
| `.dark:border-b/o` | `border-bottom-color: color-mix( in oklab, var(--dark-border-b) var(--dark-border-b-o, 100%), transparent )` | `--dark-border-b`, `--dark-border-b-o` | dark, /o |
| `.border-l/o` | `border-left-color: color-mix( in oklab, var(--border-l) var(--border-l-o, 100%), transparent )` | `--border-l`, `--border-l-o` | /o |
| `.dark:border-l/o` | `border-left-color: color-mix( in oklab, var(--dark-border-l) var(--dark-border-l-o, 100%), transparent )` | `--dark-border-l`, `--dark-border-l-o` | dark, /o |
| `.border-s/o` | `border-inline-start-color: color-mix( in oklab, var(--border-s) var(--border-s-o, 100%), transparent )` | `--border-s`, `--border-s-o` | /o |
| `.dark:border-s/o` | `border-inline-start-color: color-mix( in oklab, var(--dark-border-s) var(--dark-border-s-o, 100%), transparent )` | `--dark-border-s`, `--dark-border-s-o` | dark, /o |
| `.border-e/o` | `border-inline-end-color: color-mix( in oklab, var(--border-e) var(--border-e-o, 100%), transparent )` | `--border-e`, `--border-e-o` | /o |
| `.dark:border-e/o` | `border-inline-end-color: color-mix( in oklab, var(--dark-border-e) var(--dark-border-e-o, 100%), transparent )` | `--dark-border-e`, `--dark-border-e-o` | dark, /o |
| `.border-x/o` | `border-inline-color: color-mix( in oklab, var(--border-x) var(--border-x-o, 100%), transparent )` | `--border-x`, `--border-x-o` | /o |
| `.dark:border-x/o` | `border-inline-color: color-mix( in oklab, var(--dark-border-x) var(--dark-border-x-o, 100%), transparent )` | `--dark-border-x`, `--dark-border-x-o` | dark, /o |
| `.border-y/o` | `border-block-color: color-mix( in oklab, var(--border-y) var(--border-y-o, 100%), transparent )` | `--border-y`, `--border-y-o` | /o |
| `.dark:border-y/o` | `border-block-color: color-mix( in oklab, var(--dark-border-y) var(--dark-border-y-o, 100%), transparent )` | `--dark-border-y`, `--dark-border-y-o` | dark, /o |

## Border Radius

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/border-radius.css`, `src/css/constants/border-radius.css`, `src/css/core-components/border-radius.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.rounded` | `border-radius: var(--rounded)` | `--rounded` | — |
| `.rounded-s` | `border-start-start-radius: var(--rounded-s)`, `border-end-start-radius: var(--rounded-s)` | `--rounded-s` | — |
| `.rounded-e` | `border-start-end-radius: var(--rounded-e)`, `border-end-end-radius: var(--rounded-e)` | `--rounded-e` | — |
| `.rounded-t` | `border-top-left-radius: var(--rounded-t)`, `border-top-right-radius: var(--rounded-t)` | `--rounded-t` | — |
| `.rounded-r` | `border-top-right-radius: var(--rounded-r)`, `border-bottom-right-radius: var(--rounded-r)` | `--rounded-r` | — |
| `.rounded-b` | `border-bottom-right-radius: var(--rounded-b)`, `border-bottom-left-radius: var(--rounded-b)` | `--rounded-b` | — |
| `.rounded-l` | `border-top-left-radius: var(--rounded-l)`, `border-bottom-left-radius: var(--rounded-l)` | `--rounded-l` | — |
| `.rounded-ss` | `border-start-start-radius: var(--rounded-ss)` | `--rounded-ss` | — |
| `.rounded-se` | `border-start-end-radius: var(--rounded-se)` | `--rounded-se` | — |
| `.rounded-ee` | `border-end-end-radius: var(--rounded-ee)` | `--rounded-ee` | — |
| `.rounded-es` | `border-end-start-radius: var(--rounded-es)` | `--rounded-es` | — |
| `.rounded-tl` | `border-top-left-radius: var(--rounded-tl)` | `--rounded-tl` | — |
| `.rounded-tr` | `border-top-right-radius: var(--rounded-tr)` | `--rounded-tr` | — |
| `.rounded-br` | `border-bottom-right-radius: var(--rounded-br)` | `--rounded-br` | — |
| `.rounded-bl` | `border-bottom-left-radius: var(--rounded-bl)` | `--rounded-bl` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.rounded-none` | `border-radius: 0` | `utilities` |
| `.rounded-full` | `border-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-s-none` | `border-start-start-radius: 0`, `border-end-start-radius: 0` | `utilities` |
| `.rounded-s-full` | `border-start-start-radius: calc(infinity * 1px)`, `border-end-start-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-e-none` | `border-start-end-radius: 0`, `border-end-end-radius: 0` | `utilities` |
| `.rounded-e-full` | `border-start-end-radius: calc(infinity * 1px)`, `border-end-end-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-t-none` | `border-top-left-radius: 0`, `border-top-right-radius: 0` | `utilities` |
| `.rounded-t-full` | `border-top-left-radius: calc(infinity * 1px)`, `border-top-right-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-r-none` | `border-top-right-radius: 0`, `border-bottom-right-radius: 0` | `utilities` |
| `.rounded-r-full` | `border-top-right-radius: calc(infinity * 1px)`, `border-bottom-right-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-b-none` | `border-bottom-right-radius: 0`, `border-bottom-left-radius: 0` | `utilities` |
| `.rounded-b-full` | `border-bottom-right-radius: calc(infinity * 1px)`, `border-bottom-left-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-l-none` | `border-top-left-radius: 0`, `border-bottom-left-radius: 0` | `utilities` |
| `.rounded-l-full` | `border-top-left-radius: calc(infinity * 1px)`, `border-bottom-left-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-ss-none` | `border-start-start-radius: 0` | `utilities` |
| `.rounded-ss-full` | `border-start-start-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-se-none` | `border-start-end-radius: 0` | `utilities` |
| `.rounded-se-full` | `border-start-end-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-ee-none` | `border-end-end-radius: 0` | `utilities` |
| `.rounded-ee-full` | `border-end-end-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-es-none` | `border-end-start-radius: 0` | `utilities` |
| `.rounded-es-full` | `border-end-start-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-tl-none` | `border-top-left-radius: 0` | `utilities` |
| `.rounded-tl-full` | `border-top-left-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-tr-none` | `border-top-right-radius: 0` | `utilities` |
| `.rounded-tr-full` | `border-top-right-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-br-none` | `border-bottom-right-radius: 0` | `utilities` |
| `.rounded-br-full` | `border-bottom-right-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-bl-none` | `border-bottom-left-radius: 0` | `utilities` |
| `.rounded-bl-full` | `border-bottom-left-radius: calc(infinity * 1px)` | `utilities` |
| `.rounded-xs` | `border-radius: var(--radius-xs)` | `components` |
| `.rounded-sm` | `border-radius: var(--radius-sm)` | `components` |
| `.rounded-md` | `border-radius: var(--radius-md)` | `components` |
| `.rounded-lg` | `border-radius: var(--radius-lg)` | `components` |
| `.rounded-xl` | `border-radius: var(--radius-xl)` | `components` |
| `.rounded-2xl` | `border-radius: var(--radius-2xl)` | `components` |
| `.rounded-3xl` | `border-radius: var(--radius-3xl)` | `components` |
| `.rounded-4xl` | `border-radius: var(--radius-4xl)` | `components` |
| `.rounded-s-xs` | `border-start-start-radius: var(--radius-xs)`, `border-end-start-radius: var(--radius-xs)` | `components` |
| `.rounded-s-sm` | `border-start-start-radius: var(--radius-sm)`, `border-end-start-radius: var(--radius-sm)` | `components` |
| `.rounded-s-md` | `border-start-start-radius: var(--radius-md)`, `border-end-start-radius: var(--radius-md)` | `components` |
| `.rounded-s-lg` | `border-start-start-radius: var(--radius-lg)`, `border-end-start-radius: var(--radius-lg)` | `components` |
| `.rounded-s-xl` | `border-start-start-radius: var(--radius-xl)`, `border-end-start-radius: var(--radius-xl)` | `components` |
| `.rounded-s-2xl` | `border-start-start-radius: var(--radius-2xl)`, `border-end-start-radius: var(--radius-2xl)` | `components` |
| `.rounded-s-3xl` | `border-start-start-radius: var(--radius-3xl)`, `border-end-start-radius: var(--radius-3xl)` | `components` |
| `.rounded-s-4xl` | `border-start-start-radius: var(--radius-4xl)`, `border-end-start-radius: var(--radius-4xl)` | `components` |
| `.rounded-e-xs` | `border-start-end-radius: var(--radius-xs)`, `border-end-end-radius: var(--radius-xs)` | `components` |
| `.rounded-e-sm` | `border-start-end-radius: var(--radius-sm)`, `border-end-end-radius: var(--radius-sm)` | `components` |
| `.rounded-e-md` | `border-start-end-radius: var(--radius-md)`, `border-end-end-radius: var(--radius-md)` | `components` |
| `.rounded-e-lg` | `border-start-end-radius: var(--radius-lg)`, `border-end-end-radius: var(--radius-lg)` | `components` |
| `.rounded-e-xl` | `border-start-end-radius: var(--radius-xl)`, `border-end-end-radius: var(--radius-xl)` | `components` |
| `.rounded-e-2xl` | `border-start-end-radius: var(--radius-2xl)`, `border-end-end-radius: var(--radius-2xl)` | `components` |
| `.rounded-e-3xl` | `border-start-end-radius: var(--radius-3xl)`, `border-end-end-radius: var(--radius-3xl)` | `components` |
| `.rounded-e-4xl` | `border-start-end-radius: var(--radius-4xl)`, `border-end-end-radius: var(--radius-4xl)` | `components` |
| `.rounded-t-xs` | `border-top-left-radius: var(--radius-xs)`, `border-top-right-radius: var(--radius-xs)` | `components` |
| `.rounded-t-sm` | `border-top-left-radius: var(--radius-sm)`, `border-top-right-radius: var(--radius-sm)` | `components` |
| `.rounded-t-md` | `border-top-left-radius: var(--radius-md)`, `border-top-right-radius: var(--radius-md)` | `components` |
| `.rounded-t-lg` | `border-top-left-radius: var(--radius-lg)`, `border-top-right-radius: var(--radius-lg)` | `components` |
| `.rounded-t-xl` | `border-top-left-radius: var(--radius-xl)`, `border-top-right-radius: var(--radius-xl)` | `components` |
| `.rounded-t-2xl` | `border-top-left-radius: var(--radius-2xl)`, `border-top-right-radius: var(--radius-2xl)` | `components` |
| `.rounded-t-3xl` | `border-top-left-radius: var(--radius-3xl)`, `border-top-right-radius: var(--radius-3xl)` | `components` |
| `.rounded-t-4xl` | `border-top-left-radius: var(--radius-4xl)`, `border-top-right-radius: var(--radius-4xl)` | `components` |
| `.rounded-r-xs` | `border-top-right-radius: var(--radius-xs)`, `border-bottom-right-radius: var(--radius-xs)` | `components` |
| `.rounded-r-sm` | `border-top-right-radius: var(--radius-sm)`, `border-bottom-right-radius: var(--radius-sm)` | `components` |
| `.rounded-r-md` | `border-top-right-radius: var(--radius-md)`, `border-bottom-right-radius: var(--radius-md)` | `components` |
| `.rounded-r-lg` | `border-top-right-radius: var(--radius-lg)`, `border-bottom-right-radius: var(--radius-lg)` | `components` |
| `.rounded-r-xl` | `border-top-right-radius: var(--radius-xl)`, `border-bottom-right-radius: var(--radius-xl)` | `components` |
| `.rounded-r-2xl` | `border-top-right-radius: var(--radius-2xl)`, `border-bottom-right-radius: var(--radius-2xl)` | `components` |
| `.rounded-r-3xl` | `border-top-right-radius: var(--radius-3xl)`, `border-bottom-right-radius: var(--radius-3xl)` | `components` |
| `.rounded-r-4xl` | `border-top-right-radius: var(--radius-4xl)`, `border-bottom-right-radius: var(--radius-4xl)` | `components` |
| `.rounded-b-xs` | `border-bottom-right-radius: var(--radius-xs)`, `border-bottom-left-radius: var(--radius-xs)` | `components` |
| `.rounded-b-sm` | `border-bottom-right-radius: var(--radius-sm)`, `border-bottom-left-radius: var(--radius-sm)` | `components` |
| `.rounded-b-md` | `border-bottom-right-radius: var(--radius-md)`, `border-bottom-left-radius: var(--radius-md)` | `components` |
| `.rounded-b-lg` | `border-bottom-right-radius: var(--radius-lg)`, `border-bottom-left-radius: var(--radius-lg)` | `components` |
| `.rounded-b-xl` | `border-bottom-right-radius: var(--radius-xl)`, `border-bottom-left-radius: var(--radius-xl)` | `components` |
| `.rounded-b-2xl` | `border-bottom-right-radius: var(--radius-2xl)`, `border-bottom-left-radius: var(--radius-2xl)` | `components` |
| `.rounded-b-3xl` | `border-bottom-right-radius: var(--radius-3xl)`, `border-bottom-left-radius: var(--radius-3xl)` | `components` |
| `.rounded-b-4xl` | `border-bottom-right-radius: var(--radius-4xl)`, `border-bottom-left-radius: var(--radius-4xl)` | `components` |
| `.rounded-l-xs` | `border-top-left-radius: var(--radius-xs)`, `border-bottom-left-radius: var(--radius-xs)` | `components` |
| `.rounded-l-sm` | `border-top-left-radius: var(--radius-sm)`, `border-bottom-left-radius: var(--radius-sm)` | `components` |
| `.rounded-l-md` | `border-top-left-radius: var(--radius-md)`, `border-bottom-left-radius: var(--radius-md)` | `components` |
| `.rounded-l-lg` | `border-top-left-radius: var(--radius-lg)`, `border-bottom-left-radius: var(--radius-lg)` | `components` |
| `.rounded-l-xl` | `border-top-left-radius: var(--radius-xl)`, `border-bottom-left-radius: var(--radius-xl)` | `components` |
| `.rounded-l-2xl` | `border-top-left-radius: var(--radius-2xl)`, `border-bottom-left-radius: var(--radius-2xl)` | `components` |
| `.rounded-l-3xl` | `border-top-left-radius: var(--radius-3xl)`, `border-bottom-left-radius: var(--radius-3xl)` | `components` |
| `.rounded-l-4xl` | `border-top-left-radius: var(--radius-4xl)`, `border-bottom-left-radius: var(--radius-4xl)` | `components` |
| `.rounded-ss-xs` | `border-start-start-radius: var(--radius-xs)` | `components` |
| `.rounded-ss-sm` | `border-start-start-radius: var(--radius-sm)` | `components` |
| `.rounded-ss-md` | `border-start-start-radius: var(--radius-md)` | `components` |
| `.rounded-ss-lg` | `border-start-start-radius: var(--radius-lg)` | `components` |
| `.rounded-ss-xl` | `border-start-start-radius: var(--radius-xl)` | `components` |
| `.rounded-ss-2xl` | `border-start-start-radius: var(--radius-2xl)` | `components` |
| `.rounded-ss-3xl` | `border-start-start-radius: var(--radius-3xl)` | `components` |
| `.rounded-ss-4xl` | `border-start-start-radius: var(--radius-4xl)` | `components` |
| `.rounded-se-xs` | `border-start-end-radius: var(--radius-xs)` | `components` |
| `.rounded-se-sm` | `border-start-end-radius: var(--radius-sm)` | `components` |
| `.rounded-se-md` | `border-start-end-radius: var(--radius-md)` | `components` |
| `.rounded-se-lg` | `border-start-end-radius: var(--radius-lg)` | `components` |
| `.rounded-se-xl` | `border-start-end-radius: var(--radius-xl)` | `components` |
| `.rounded-se-2xl` | `border-start-end-radius: var(--radius-2xl)` | `components` |
| `.rounded-se-3xl` | `border-start-end-radius: var(--radius-3xl)` | `components` |
| `.rounded-se-4xl` | `border-start-end-radius: var(--radius-4xl)` | `components` |
| `.rounded-ee-xs` | `border-end-end-radius: var(--radius-xs)` | `components` |
| `.rounded-ee-sm` | `border-end-end-radius: var(--radius-sm)` | `components` |
| `.rounded-ee-md` | `border-end-end-radius: var(--radius-md)` | `components` |
| `.rounded-ee-lg` | `border-end-end-radius: var(--radius-lg)` | `components` |
| `.rounded-ee-xl` | `border-end-end-radius: var(--radius-xl)` | `components` |
| `.rounded-ee-2xl` | `border-end-end-radius: var(--radius-2xl)` | `components` |
| `.rounded-ee-3xl` | `border-end-end-radius: var(--radius-3xl)` | `components` |
| `.rounded-ee-4xl` | `border-end-end-radius: var(--radius-4xl)` | `components` |
| `.rounded-es-xs` | `border-end-start-radius: var(--radius-xs)` | `components` |
| `.rounded-es-sm` | `border-end-start-radius: var(--radius-sm)` | `components` |
| `.rounded-es-md` | `border-end-start-radius: var(--radius-md)` | `components` |
| `.rounded-es-lg` | `border-end-start-radius: var(--radius-lg)` | `components` |
| `.rounded-es-xl` | `border-end-start-radius: var(--radius-xl)` | `components` |
| `.rounded-es-2xl` | `border-end-start-radius: var(--radius-2xl)` | `components` |
| `.rounded-es-3xl` | `border-end-start-radius: var(--radius-3xl)` | `components` |
| `.rounded-es-4xl` | `border-end-start-radius: var(--radius-4xl)` | `components` |
| `.rounded-tl-xs` | `border-top-left-radius: var(--radius-xs)` | `components` |
| `.rounded-tl-sm` | `border-top-left-radius: var(--radius-sm)` | `components` |
| `.rounded-tl-md` | `border-top-left-radius: var(--radius-md)` | `components` |
| `.rounded-tl-lg` | `border-top-left-radius: var(--radius-lg)` | `components` |
| `.rounded-tl-xl` | `border-top-left-radius: var(--radius-xl)` | `components` |
| `.rounded-tl-2xl` | `border-top-left-radius: var(--radius-2xl)` | `components` |
| `.rounded-tl-3xl` | `border-top-left-radius: var(--radius-3xl)` | `components` |
| `.rounded-tl-4xl` | `border-top-left-radius: var(--radius-4xl)` | `components` |
| `.rounded-tr-xs` | `border-top-right-radius: var(--radius-xs)` | `components` |
| `.rounded-tr-sm` | `border-top-right-radius: var(--radius-sm)` | `components` |
| `.rounded-tr-md` | `border-top-right-radius: var(--radius-md)` | `components` |
| `.rounded-tr-lg` | `border-top-right-radius: var(--radius-lg)` | `components` |
| `.rounded-tr-xl` | `border-top-right-radius: var(--radius-xl)` | `components` |
| `.rounded-tr-2xl` | `border-top-right-radius: var(--radius-2xl)` | `components` |
| `.rounded-tr-3xl` | `border-top-right-radius: var(--radius-3xl)` | `components` |
| `.rounded-tr-4xl` | `border-top-right-radius: var(--radius-4xl)` | `components` |
| `.rounded-br-xs` | `border-bottom-right-radius: var(--radius-xs)` | `components` |
| `.rounded-br-sm` | `border-bottom-right-radius: var(--radius-sm)` | `components` |
| `.rounded-br-md` | `border-bottom-right-radius: var(--radius-md)` | `components` |
| `.rounded-br-lg` | `border-bottom-right-radius: var(--radius-lg)` | `components` |
| `.rounded-br-xl` | `border-bottom-right-radius: var(--radius-xl)` | `components` |
| `.rounded-br-2xl` | `border-bottom-right-radius: var(--radius-2xl)` | `components` |
| `.rounded-br-3xl` | `border-bottom-right-radius: var(--radius-3xl)` | `components` |
| `.rounded-br-4xl` | `border-bottom-right-radius: var(--radius-4xl)` | `components` |
| `.rounded-bl-xs` | `border-bottom-left-radius: var(--radius-xs)` | `components` |
| `.rounded-bl-sm` | `border-bottom-left-radius: var(--radius-sm)` | `components` |
| `.rounded-bl-md` | `border-bottom-left-radius: var(--radius-md)` | `components` |
| `.rounded-bl-lg` | `border-bottom-left-radius: var(--radius-lg)` | `components` |
| `.rounded-bl-xl` | `border-bottom-left-radius: var(--radius-xl)` | `components` |
| `.rounded-bl-2xl` | `border-bottom-left-radius: var(--radius-2xl)` | `components` |
| `.rounded-bl-3xl` | `border-bottom-left-radius: var(--radius-3xl)` | `components` |
| `.rounded-bl-4xl` | `border-bottom-left-radius: var(--radius-4xl)` | `components` |

## Border Style

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/border-style.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.border-solid` | `--tw-border-style: solid`, `border-style: solid` | `utilities` |
| `.border-dashed` | `--tw-border-style: dashed`, `border-style: dashed` | `utilities` |
| `.border-dotted` | `--tw-border-style: dotted`, `border-style: dotted` | `utilities` |
| `.border-double` | `--tw-border-style: double`, `border-style: double` | `utilities` |
| `.border-hidden` | `--tw-border-style: hidden`, `border-style: hidden` | `utilities` |
| `.border-none` | `--tw-border-style: none`, `border-style: none` | `utilities` |

## Border Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/border-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.border-w` | `border-width: var(--border-w)` | `--border-w` | — |
| `.border-t-w` | `border-top-width: var(--border-t-w)` | `--border-t-w` | — |
| `.border-r-w` | `border-right-width: var(--border-r-w)` | `--border-r-w` | — |
| `.border-b-w` | `border-bottom-width: var(--border-b-w)` | `--border-b-w` | — |
| `.border-l-w` | `border-left-width: var(--border-l-w)` | `--border-l-w` | — |
| `.border-s-w` | `border-inline-start-width: var(--border-s-w)` | `--border-s-w` | — |
| `.border-e-w` | `border-inline-end-width: var(--border-e-w)` | `--border-e-w` | — |
| `.border-x-w` | `border-inline-width: var(--border-x-w)` | `--border-x-w` | — |
| `.border-y-w` | `border-block-width: var(--border-y-w)` | `--border-y-w` | — |

## Divide

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/divide.css`, `src/css/constants/divide.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.divide-x :where(& > :not(:last-child))` | `--tw-divide-x-reverse: 0`, `border-inline-style: var(--tw-border-style)`, `border-inline-start-width: calc( var(--spacing) * var(--border-w) * var(--tw-divide-x-reverse) )`, `border-inline-end-width: calc( var(--spacing) * var(--border-w) * (1 - var(--tw-divide-x-reverse)) )` | `--border-w` | scaled |
| `.[divide-x] :where(& > :not(:last-child))` | `--tw-divide-x-reverse: 0`, `border-inline-style: var(--tw-border-style)`, `border-inline-start-width: calc( var(--border-w) * var(--tw-divide-x-reverse) )`, `border-inline-end-width: calc( var(--border-w) * (1 - var(--tw-divide-x-reverse)) )` | `--border-w` | — |
| `.divide-y :where(& > :not(:last-child))` | `--tw-divide-y-reverse: 0`, `border-block-style: var(--tw-border-style)`, `border-block-start-width: calc( var(--spacing) * var(--border-w) * var(--tw-divide-y-reverse) )`, `border-block-end-width: calc( var(--spacing) * var(--border-w) * (1 - var(--tw-divide-y-reverse)) )` | `--border-w` | scaled |
| `.[divide-y] :where(& > :not(:last-child))` | `--tw-divide-y-reverse: 0`, `border-block-style: var(--tw-border-style)`, `border-block-start-width: calc( var(--border-w) * var(--tw-divide-y-reverse) )`, `border-block-end-width: calc( var(--border-w) * (1 - var(--tw-divide-y-reverse)) )` | `--border-w` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.divide-x-reverse :where(& > :not(:last-child))` | `--tw-divide-x-reverse: 1` | `utilities` |
| `.divide-y-reverse :where(& > :not(:last-child))` | `--tw-divide-y-reverse: 1` | `utilities` |

## Outline Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/outline-color.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.outline` | `outline-color: var(--outline)` | `--outline` | — |
| `.dark:outline` | `outline-color: var(--dark-outline)` | `--dark-outline` | dark |

## Outline Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/outline-color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.outline/o` | `outline-color: color-mix( in oklab, var(--outline) var(--outline-o, 100%), transparent )` | `--outline`, `--outline-o` | /o |
| `.dark:outline/o` | `outline-color: color-mix( in oklab, var(--dark-outline) var(--dark-outline-o, 100%), transparent )` | `--dark-outline`, `--dark-outline-o` | dark, /o |

## Outline Offset

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/outline-offset.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.outline-offset` | `outline-offset: var(--outline-offset)` | `--outline-offset` | — |

## Outline Style

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/outline-style.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.outline-none` | `outline: none` | `utilities` |
| `.outline-hidden` | `outline: 2px solid transparent`, `outline-offset: 2px` | `utilities` |
| `.outline-dashed` | `outline-style: dashed` | `utilities` |
| `.outline-dotted` | `outline-style: dotted` | `utilities` |
| `.outline-double` | `outline-style: double` | `utilities` |
| `.outline-solid` | `outline-style: solid` | `utilities` |

## Outline Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/outline-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.outline-w` | `outline-width: var(--outline-w)` | `--outline-w` | — |

# Effects

> Box shadows, rings, inset rings, opacity, blend modes, and CSS masks.

## Box Shadow

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/box-shadow.css`, `src/css/constants/box-shadow.css`, `src/css/core-components/box-shadow.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.shadow` | `--tw-shadow-color: var(--shadow, rgb(0 0 0 / 0.1))`, `--tw-shadow: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--shadow` | — |
| `.dark:shadow` | `--tw-shadow-color: var(--dark-shadow, rgb(0 0 0 / 0.1))`, `--tw-shadow: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--dark-shadow` | dark |
| `.[shadow]` | `box-shadow: var(--shadow)` | `--shadow` | — |
| `.dark:[shadow]` | `box-shadow: var(--dark-shadow)` | `--dark-shadow` | dark |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.shadow-none` | `box-shadow: 0 0 #0000` | `utilities` |
| `.shadow-2xs` | `--tw-shadow: 0 1px var(--tw-shadow-color)` | `components` |
| `.shadow-xs` | `--tw-shadow: 0 1px 2px 0 var(--tw-shadow-color)` | `components` |
| `.shadow-sm` | `--tw-shadow: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color)` | `components` |
| `.shadow-md` | `--tw-shadow: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color)` | `components` |
| `.shadow-lg` | `--tw-shadow: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color)` | `components` |
| `.shadow-xl` | `--tw-shadow: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color)` | `components` |

## Box Shadow Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/box-shadow-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.shadow/o` | `--tw-shadow-color: color-mix( in oklab, var(--shadow) var(--shadow-o, 100%), transparent )`, `--tw-shadow: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--shadow`, `--shadow-o` | /o |
| `.dark:shadow/o` | `--tw-shadow-color: color-mix( in oklab, var(--dark-shadow) var(--dark-shadow-o, 100%), transparent )`, `--tw-shadow: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--dark-shadow`, `--dark-shadow-o` | dark, /o |

## Inset Ring

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/inset-ring.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.inset-ring` | `--tw-inset-ring-width: 1px`, `--tw-inset-ring-color: var(--inset-ring, currentColor)`, `--tw-inset-ring-shadow: inset 0 0 0 var(--tw-inset-ring-width) var(--tw-inset-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--inset-ring` | — |
| `.dark:inset-ring` | `--tw-inset-ring-width: 1px`, `--tw-inset-ring-color: var(--dark-inset-ring, currentColor)`, `--tw-inset-ring-shadow: inset 0 0 0 var(--tw-inset-ring-width) var(--tw-inset-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--dark-inset-ring` | dark |

## Inset Ring Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/inset-ring-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.inset-ring/o` | `--tw-inset-ring-width: 1px`, `--tw-inset-ring-color: color-mix( in oklab, var(--inset-ring) var(--inset-ring-o, 100%), transparent )`, `--tw-inset-ring-shadow: inset 0 0 0 var(--tw-inset-ring-width) var(--tw-inset-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--inset-ring`, `--inset-ring-o` | /o |
| `.dark:inset-ring/o` | `--tw-inset-ring-width: 1px`, `--tw-inset-ring-color: color-mix( in oklab, var(--dark-inset-ring) var(--dark-inset-ring-o, 100%), transparent )`, `--tw-inset-ring-shadow: inset 0 0 0 var(--tw-inset-ring-width) var(--tw-inset-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--dark-inset-ring`, `--dark-inset-ring-o` | dark, /o |

## Inset Ring Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/inset-ring-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.inset-ring-w` | `--tw-inset-ring-width: var(--inset-ring-w)` | `--inset-ring-w` | — |

## Mask Clip

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mask-clip.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-clip-border` | `mask-clip: border-box` | `utilities` |
| `.mask-clip-padding` | `mask-clip: padding-box` | `utilities` |
| `.mask-clip-content` | `mask-clip: content-box` | `utilities` |
| `.mask-clip-fill` | `mask-clip: fill-box` | `utilities` |
| `.mask-clip-stroke` | `mask-clip: stroke-box` | `utilities` |
| `.mask-clip-view` | `mask-clip: view-box` | `utilities` |
| `.mask-no-clip` | `mask-clip: no-clip` | `utilities` |

## Mask Composite

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mask-composite.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-add` | `mask-composite: add` | `utilities` |
| `.mask-subtract` | `mask-composite: subtract` | `utilities` |
| `.mask-intersect` | `mask-composite: intersect` | `utilities` |
| `.mask-exclude` | `mask-composite: exclude` | `utilities` |

## Mask Mode

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mask-mode.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-alpha` | `mask-mode: alpha` | `utilities` |
| `.mask-luminance` | `mask-mode: luminance` | `utilities` |
| `.mask-match` | `mask-mode: match-source` | `utilities` |

## Mask Origin

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mask-origin.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-origin-border` | `mask-origin: border-box` | `utilities` |
| `.mask-origin-padding` | `mask-origin: padding-box` | `utilities` |
| `.mask-origin-content` | `mask-origin: content-box` | `utilities` |
| `.mask-origin-fill` | `mask-origin: fill-box` | `utilities` |
| `.mask-origin-stroke` | `mask-origin: stroke-box` | `utilities` |
| `.mask-origin-view` | `mask-origin: view-box` | `utilities` |

## Mask Position

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/mask-position.css`, `src/css/constants/mask-position.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.mask-position` | `mask-position: var(--mask-position)` | `--mask-position` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-top-left` | `mask-position: top left` | `utilities` |
| `.mask-top` | `mask-position: top` | `utilities` |
| `.mask-top-right` | `mask-position: top right` | `utilities` |
| `.mask-left` | `mask-position: left` | `utilities` |
| `.mask-center` | `mask-position: center` | `utilities` |
| `.mask-right` | `mask-position: right` | `utilities` |
| `.mask-bottom-left` | `mask-position: bottom left` | `utilities` |
| `.mask-bottom` | `mask-position: bottom` | `utilities` |
| `.mask-bottom-right` | `mask-position: bottom right` | `utilities` |

## Mask Repeat

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mask-repeat.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-repeat` | `mask-repeat: repeat` | `utilities` |
| `.mask-no-repeat` | `mask-repeat: no-repeat` | `utilities` |
| `.mask-repeat-x` | `mask-repeat: repeat-x` | `utilities` |
| `.mask-repeat-y` | `mask-repeat: repeat-y` | `utilities` |
| `.mask-repeat-space` | `mask-repeat: space` | `utilities` |
| `.mask-repeat-round` | `mask-repeat: round` | `utilities` |

## Mask Size

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/mask-size.css`, `src/css/constants/mask-size.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.mask-size` | `mask-size: var(--mask-size)` | `--mask-size` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-auto` | `mask-size: auto` | `utilities` |
| `.mask-cover` | `mask-size: cover` | `utilities` |
| `.mask-contain` | `mask-size: contain` | `utilities` |

## Mask Type

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mask-type.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mask-type-alpha` | `mask-type: alpha` | `utilities` |
| `.mask-type-luminance` | `mask-type: luminance` | `utilities` |

## Mix Blend Mode

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/mix-blend-mode.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.mix-blend-normal` | `mix-blend-mode: normal` | `utilities` |
| `.mix-blend-multiply` | `mix-blend-mode: multiply` | `utilities` |
| `.mix-blend-screen` | `mix-blend-mode: screen` | `utilities` |
| `.mix-blend-overlay` | `mix-blend-mode: overlay` | `utilities` |
| `.mix-blend-darken` | `mix-blend-mode: darken` | `utilities` |
| `.mix-blend-lighten` | `mix-blend-mode: lighten` | `utilities` |
| `.mix-blend-color-dodge` | `mix-blend-mode: color-dodge` | `utilities` |
| `.mix-blend-color-burn` | `mix-blend-mode: color-burn` | `utilities` |
| `.mix-blend-hard-light` | `mix-blend-mode: hard-light` | `utilities` |
| `.mix-blend-soft-light` | `mix-blend-mode: soft-light` | `utilities` |
| `.mix-blend-difference` | `mix-blend-mode: difference` | `utilities` |
| `.mix-blend-exclusion` | `mix-blend-mode: exclusion` | `utilities` |
| `.mix-blend-hue` | `mix-blend-mode: hue` | `utilities` |
| `.mix-blend-saturation` | `mix-blend-mode: saturation` | `utilities` |
| `.mix-blend-color` | `mix-blend-mode: color` | `utilities` |
| `.mix-blend-luminosity` | `mix-blend-mode: luminosity` | `utilities` |
| `.mix-blend-plus-darker` | `mix-blend-mode: plus-darker` | `utilities` |
| `.mix-blend-plus-lighter` | `mix-blend-mode: plus-lighter` | `utilities` |

## Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.opacity` | `opacity: var(--opacity)` | `--opacity` | — |

## Ring

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/ring.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.ring` | `--tw-ring-color: var(--ring, currentColor)`, `--tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(var(--tw-ring-width) + var(--tw-ring-offset-width)) var(--tw-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--ring` | — |
| `.dark:ring` | `--tw-ring-color: var(--dark-ring, currentColor)`, `--tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(var(--tw-ring-width) + var(--tw-ring-offset-width)) var(--tw-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--dark-ring` | dark |

## Ring Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/ring-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.ring/o` | `--tw-ring-width: 1px`, `--tw-ring-color: color-mix( in oklab, var(--ring) var(--ring-o, 100%), transparent )`, `--tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(var(--tw-ring-width) + var(--tw-ring-offset-width)) var(--tw-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--ring`, `--ring-o` | /o |
| `.dark:ring/o` | `--tw-ring-width: 1px`, `--tw-ring-color: color-mix( in oklab, var(--dark-ring) var(--dark-ring-o, 100%), transparent )`, `--tw-ring-shadow: var(--tw-ring-inset,) 0 0 0 calc(var(--tw-ring-width) + var(--tw-ring-offset-width)) var(--tw-ring-color)`, `box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)` | `--dark-ring`, `--dark-ring-o` | dark, /o |

## Ring Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/ring-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.ring-w` | `--tw-ring-width: var(--ring-w)` | `--ring-w` | — |

# Filters

> Element filters and backdrop filters (blur, brightness, contrast, grayscale, hue-rotate, invert, saturate, sepia).

## Backdrop Blur

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-blur.css`, `src/css/core-components/backdrop-blur.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-blur` | `backdrop-filter: blur(var(--backdrop-blur))` | `--backdrop-blur` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.backdrop-blur-xs` | `--tw-backdrop-blur: blur(var(--blur-xs))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-sm` | `--tw-backdrop-blur: blur(var(--blur-sm))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-md` | `--tw-backdrop-blur: blur(var(--blur-md))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-lg` | `--tw-backdrop-blur: blur(var(--blur-lg))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-xl` | `--tw-backdrop-blur: blur(var(--blur-xl))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-2xl` | `--tw-backdrop-blur: blur(var(--blur-2xl))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-3xl` | `--tw-backdrop-blur: blur(var(--blur-3xl))`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |
| `.backdrop-blur-none` | `--tw-backdrop-blur: blur(0)`, `backdrop-filter: var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)` | `components` |

## Backdrop Brightness

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-brightness.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-brightness` | `backdrop-filter: brightness(var(--backdrop-brightness))` | `--backdrop-brightness` | — |

## Backdrop Contrast

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-contrast.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-contrast` | `backdrop-filter: contrast(var(--backdrop-contrast))` | `--backdrop-contrast` | — |

## Backdrop Filter

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-filter.css`, `src/css/constants/backdrop-filter.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-filter` | `backdrop-filter: var(--backdrop-filter)` | `--backdrop-filter` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.backdrop-filter-none` | `backdrop-filter: none` | `utilities` |

## Backdrop Grayscale

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-grayscale.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-grayscale` | `backdrop-filter: grayscale(var(--backdrop-grayscale))` | `--backdrop-grayscale` | — |

## Backdrop Hue Rotate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-hue-rotate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-hue-rotate` | `backdrop-filter: hue-rotate(var(--backdrop-hue-rotate))` | `--backdrop-hue-rotate` | — |

## Backdrop Invert

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-invert.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-invert` | `backdrop-filter: invert(var(--backdrop-invert))` | `--backdrop-invert` | — |

## Backdrop Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-opacity` | `backdrop-filter: opacity(var(--backdrop-opacity))` | `--backdrop-opacity` | — |

## Backdrop Saturate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-saturate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-saturate` | `backdrop-filter: saturate(var(--backdrop-saturate))` | `--backdrop-saturate` | — |

## Backdrop Sepia

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/backdrop-sepia.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.backdrop-sepia` | `backdrop-filter: sepia(var(--backdrop-sepia))` | `--backdrop-sepia` | — |

## Blur

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/blur.css`, `src/css/constants/blur.css`, `src/css/core-components/blur.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.blur` | `filter: blur(var(--blur))` | `--blur` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.blur-none` | `filter: blur(0)` | `utilities` |
| `.blur-xs` | `filter: blur(var(--blur-xs))` | `components` |
| `.blur-sm` | `filter: blur(var(--blur-sm))` | `components` |
| `.blur-md` | `filter: blur(var(--blur-md))` | `components` |
| `.blur-lg` | `filter: blur(var(--blur-lg))` | `components` |
| `.blur-xl` | `filter: blur(var(--blur-xl))` | `components` |
| `.blur-2xl` | `filter: blur(var(--blur-2xl))` | `components` |
| `.blur-3xl` | `filter: blur(var(--blur-3xl))` | `components` |

## Brightness

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/brightness.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.brightness` | `filter: brightness(var(--brightness))` | `--brightness` | — |

## Contrast

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/contrast.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.contrast` | `filter: contrast(var(--contrast))` | `--contrast` | — |

## Filter

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/filter.css`, `src/css/constants/filter.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.filter` | `filter: var(--filter)` | `--filter` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.filter-none` | `filter: none` | `utilities` |

## Grayscale

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/grayscale.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.grayscale` | `filter: grayscale(var(--grayscale))` | `--grayscale` | — |

## Hue Rotate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/hue-rotate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.hue-rotate` | `filter: hue-rotate(var(--hue-rotate))` | `--hue-rotate` | — |

## Invert

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/invert.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.invert` | `filter: invert(var(--invert))` | `--invert` | — |

## Saturate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/saturate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.saturate` | `filter: saturate(var(--saturate))` | `--saturate` | — |

## Sepia

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/sepia.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.sepia` | `filter: sepia(var(--sepia))` | `--sepia` | — |

# Tables

> Table border collapse, border spacing, caption placement, and layout algorithm.

## Border Collapse

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/border-collapse.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.border-collapse` | `border-collapse: collapse` | `utilities` |
| `.border-separate` | `border-collapse: separate` | `utilities` |

## Border Spacing

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/border-spacing.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.border-spacing` | `border-spacing: calc(var(--spacing) * var(--border-spacing))` | `--border-spacing` | scaled |
| `.[border-spacing]` | `border-spacing: var(--border-spacing)` | `--border-spacing` | — |
| `.border-spacing-x` | `--tw-border-spacing-x: calc(var(--spacing) * var(--border-spacing-x))`, `border-spacing: var(--tw-border-spacing-x) var(--tw-border-spacing-y)` | `--border-spacing-x` | scaled |
| `.[border-spacing-x]` | `--tw-border-spacing-x: var(--border-spacing-x)`, `border-spacing: var(--tw-border-spacing-x) var(--tw-border-spacing-y)` | `--border-spacing-x` | — |
| `.border-spacing-y` | `--tw-border-spacing-y: calc(var(--spacing) * var(--border-spacing-y))`, `border-spacing: var(--tw-border-spacing-x) var(--tw-border-spacing-y)` | `--border-spacing-y` | scaled |
| `.[border-spacing-y]` | `--tw-border-spacing-y: var(--border-spacing-y)`, `border-spacing: var(--tw-border-spacing-x) var(--tw-border-spacing-y)` | `--border-spacing-y` | — |

## Caption Side

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/caption-side.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.caption-top` | `caption-side: top` | `utilities` |
| `.caption-bottom` | `caption-side: bottom` | `utilities` |

## Table Layout

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/table-layout.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.table-auto` | `table-layout: auto` | `utilities` |
| `.table-fixed` | `table-layout: fixed` | `utilities` |

# Transitions & Animation

> CSS animations and transition property, duration, delay, timing function, and behavior.

## Animate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/animate.css`, `src/css/core-components/animate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.animate` | `animation: var(--animate)` | `--animate` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.animate-spin` | `animation: var(--animate-spin)` | `components` |
| `.animate-ping` | `animation: var(--animate-ping)` | `components` |
| `.animate-pulse` | `animation: var(--animate-pulse)` | `components` |
| `.animate-bounce` | `animation: var(--animate-bounce)` | `components` |
| `.animate-none` | `animation: none` | `components` |

## Transition Behavior

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/transition-behavior.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.transition-normal` | `transition-behavior: normal` | `utilities` |
| `.transition-discrete` | `transition-behavior: allow-discrete` | `utilities` |

## Transition Delay

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/transition-delay.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.delay` | `transition-delay: var(--delay)` | `--delay` | — |

## Transition Duration

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/transition-duration.css`, `src/css/constants/transition-duration.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.duration` | `transition-duration: var(--duration)` | `--duration` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.duration-initial` | `transition-duration: initial` | `utilities` |

## Transition Property

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/transition-property.css`, `src/css/constants/transition-property.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.transition` | `transition-property: var(--transition, var(--default-transition-property))`, `transition-timing-function: var(--default-transition-timing-function)`, `transition-duration: var(--default-transition-duration)` | `--transition` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.transition-all` | `--default-transition-property: all` | `utilities` |
| `.transition-colors` | `--default-transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to` | `utilities` |
| `.transition-opacity` | `--default-transition-property: opacity` | `utilities` |
| `.transition-shadow` | `--default-transition-property: box-shadow` | `utilities` |
| `.transition-transform` | `--default-transition-property: transform, translate, scale, rotate` | `utilities` |
| `.transition-none` | `transition-property: none` | `utilities` |

## Transition Timing Function

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/transition-timing-function.css`, `src/css/constants/transition-timing-function.css`, `src/css/core-components/transition-timing-function.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.ease` | `transition-timing-function: var(--ease)` | `--ease` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.ease-linear` | `transition-timing-function: linear` | `utilities` |
| `.ease-initial` | `transition-timing-function: initial` | `utilities` |
| `.ease-in` | `transition-timing-function: var(--ease-in)` | `components` |
| `.ease-out` | `transition-timing-function: var(--ease-out)` | `components` |
| `.ease-in-out` | `transition-timing-function: var(--ease-in-out)` | `components` |

# Transforms

> 2D/3D transforms: translate, rotate, scale, skew, perspective, transform origin, and backface visibility.

## Backface Visibility

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/backface-visibility.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.backface-hidden` | `backface-visibility: hidden` | `utilities` |
| `.backface-visible` | `backface-visibility: visible` | `utilities` |

## Perspective

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/perspective.css`, `src/css/constants/perspective.css`, `src/css/core-components/perspective.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.perspective` | `perspective: var(--perspective)` | `--perspective` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.perspective-none` | `perspective: none` | `components` |
| `.perspective-dramatic` | `perspective: var(--perspective-dramatic)` | `components` |
| `.perspective-near` | `perspective: var(--perspective-near)` | `components` |
| `.perspective-normal` | `perspective: var(--perspective-normal)` | `components` |
| `.perspective-midrange` | `perspective: var(--perspective-midrange)` | `components` |
| `.perspective-distant` | `perspective: var(--perspective-distant)` | `components` |

## Perspective Origin

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/perspective-origin.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.perspective-origin` | `perspective-origin: var(--perspective-origin)` | `--perspective-origin` | — |

## Rotate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/rotate.css`, `src/css/constants/rotate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.rotate` | `rotate: var(--rotate)` | `--rotate` | — |
| `.rotate-x` | `--tw-rotate-x: rotateX(var(--rotate-x))`, `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `--rotate-x` | — |
| `.rotate-y` | `--tw-rotate-y: rotateY(var(--rotate-y))`, `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `--rotate-y` | — |
| `.rotate-z` | `--tw-rotate-z: rotateZ(var(--rotate-z))`, `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `--rotate-z` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.rotate-none` | `transform: none` | `utilities` |

## Scale

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/scale.css`, `src/css/constants/scale.css`, `src/css/core-components/scale.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.scale` | `--tw-scale-x: var(--scale)`, `--tw-scale-y: var(--scale)`, `--tw-scale-z: var(--scale)`, `scale: var(--tw-scale-x) var(--tw-scale-y)` | `--scale` | — |
| `.scale-x` | `--tw-scale-x: var(--scale-x)`, `scale: var(--tw-scale-x) var(--tw-scale-y)` | `--scale-x` | — |
| `.scale-y` | `--tw-scale-y: var(--scale-y)`, `scale: var(--tw-scale-x) var(--tw-scale-y)` | `--scale-y` | — |
| `.scale-z` | `--tw-scale-z: var(--scale-z)`, `scale: var(--tw-scale-x) var(--tw-scale-y) var(--tw-scale-z)` | `--scale-z` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.scale-none` | `transform: none` | `utilities` |
| `.scale-3d` | `scale: var(--tw-scale-x) var(--tw-scale-y) var(--tw-scale-z)` | `components` |

## Skew

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/skew.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.skew` | `--tw-skew-x: skewX(var(--skew))`, `--tw-skew-y: skewY(var(--skew))`, `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `--skew` | — |
| `.skew-x` | `--tw-skew-x: skewX(var(--skew-x))`, `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `--skew-x` | — |
| `.skew-y` | `--tw-skew-y: skewY(var(--skew-y))`, `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `--skew-y` | — |

## Transform

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/transform.css`, `src/css/constants/transform.css`, `src/css/core-components/transform.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.transform` | `transform: var(--transform)` | `--transform` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.transform-none` | `transform: none` | `utilities` |
| `.transform-gpu` | `transform: translateZ(0) var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `components` |
| `.transform-cpu` | `transform: var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)` | `components` |

## Transform Origin

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/transform-origin.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.origin` | `transform-origin: var(--origin)` | `--origin` | — |

## Transform Style

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/transform-style.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.transform-3d` | `transform-style: preserve-3d` | `utilities` |
| `.transform-flat` | `transform-style: flat` | `utilities` |

## Translate

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/translate.css`, `src/css/constants/translate.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.translate` | `--tw-translate-x: calc(var(--spacing) * var(--translate))`, `--tw-translate-y: calc(var(--spacing) * var(--translate))`, `translate: var(--tw-translate-x) var(--tw-translate-y)` | `--translate` | scaled |
| `.[translate]` | `--tw-translate-x: var(--translate)`, `--tw-translate-y: var(--translate)`, `translate: var(--tw-translate-x) var(--tw-translate-y)` | `--translate` | — |
| `.translate-x` | `--tw-translate-x: calc(var(--spacing) * var(--translate-x))`, `translate: var(--tw-translate-x) var(--tw-translate-y)` | `--translate-x` | scaled |
| `.[translate-x]` | `--tw-translate-x: var(--translate-x)`, `translate: var(--tw-translate-x) var(--tw-translate-y)` | `--translate-x` | — |
| `.translate-y` | `--tw-translate-y: calc(var(--spacing) * var(--translate-y))`, `translate: var(--tw-translate-x) var(--tw-translate-y)` | `--translate-y` | scaled |
| `.[translate-y]` | `--tw-translate-y: var(--translate-y)`, `translate: var(--tw-translate-x) var(--tw-translate-y)` | `--translate-y` | — |
| `.translate-z` | `--tw-translate-z: calc(var(--spacing) * var(--translate-z))`, `translate: var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)` | `--translate-z` | scaled |
| `.[translate-z]` | `--tw-translate-z: var(--translate-z)`, `translate: var(--tw-translate-x) var(--tw-translate-y) var(--tw-translate-z)` | `--translate-z` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.translate-none` | `translate: none` | `utilities` |

# Interactivity

> Accent/caret colors, appearance, color scheme, cursor, pointer events, resize, scroll snap, touch action, and will-change.

## Accent Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/accent-color.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.accent` | `accent-color: var(--accent)` | `--accent` | — |
| `.dark:accent` | `accent-color: var(--dark-accent)` | `--dark-accent` | dark |

## Accent Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/accent-color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.accent/o` | `accent-color: color-mix( in oklab, var(--accent) var(--accent-o, 100%), transparent )` | `--accent`, `--accent-o` | /o |
| `.dark:accent/o` | `accent-color: color-mix( in oklab, var(--dark-accent) var(--dark-accent-o, 100%), transparent )` | `--dark-accent`, `--dark-accent-o` | dark, /o |

## Appearance

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/appearance.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.appearance-none` | `appearance: none` | `utilities` |
| `.appearance-auto` | `appearance: auto` | `utilities` |

## Caret Color

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/caret-color.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.caret` | `caret-color: var(--caret)` | `--caret` | — |
| `.dark:caret` | `caret-color: var(--dark-caret)` | `--dark-caret` | dark |

## Caret Color Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/caret-color-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.caret/o` | `caret-color: color-mix( in oklab, var(--caret) var(--caret-o, 100%), transparent )` | `--caret`, `--caret-o` | /o |
| `.dark:caret/o` | `caret-color: color-mix( in oklab, var(--dark-caret) var(--dark-caret-o, 100%), transparent )` | `--dark-caret`, `--dark-caret-o` | dark, /o |

## Color Scheme

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/color-scheme.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.scheme-normal` | `color-scheme: normal` | `utilities` |
| `.scheme-dark` | `color-scheme: dark` | `utilities` |
| `.scheme-light` | `color-scheme: light` | `utilities` |
| `.scheme-light-dark` | `color-scheme: light dark` | `utilities` |
| `.scheme-only-dark` | `color-scheme: only dark` | `utilities` |
| `.scheme-only-light` | `color-scheme: only light` | `utilities` |

## Cursor

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/cursor.css`, `src/css/constants/cursor.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.cursor` | `cursor: var(--cursor)` | `--cursor` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.cursor-auto` | `cursor: auto` | `utilities` |
| `.cursor-default` | `cursor: default` | `utilities` |
| `.cursor-pointer` | `cursor: pointer` | `utilities` |
| `.cursor-wait` | `cursor: wait` | `utilities` |
| `.cursor-text` | `cursor: text` | `utilities` |
| `.cursor-move` | `cursor: move` | `utilities` |
| `.cursor-help` | `cursor: help` | `utilities` |
| `.cursor-not-allowed` | `cursor: not-allowed` | `utilities` |
| `.cursor-none` | `cursor: none` | `utilities` |
| `.cursor-context-menu` | `cursor: context-menu` | `utilities` |
| `.cursor-progress` | `cursor: progress` | `utilities` |
| `.cursor-cell` | `cursor: cell` | `utilities` |
| `.cursor-crosshair` | `cursor: crosshair` | `utilities` |
| `.cursor-vertical-text` | `cursor: vertical-text` | `utilities` |
| `.cursor-alias` | `cursor: alias` | `utilities` |
| `.cursor-copy` | `cursor: copy` | `utilities` |
| `.cursor-no-drop` | `cursor: no-drop` | `utilities` |
| `.cursor-grab` | `cursor: grab` | `utilities` |
| `.cursor-grabbing` | `cursor: grabbing` | `utilities` |
| `.cursor-all-scroll` | `cursor: all-scroll` | `utilities` |
| `.cursor-col-resize` | `cursor: col-resize` | `utilities` |
| `.cursor-row-resize` | `cursor: row-resize` | `utilities` |
| `.cursor-n-resize` | `cursor: n-resize` | `utilities` |
| `.cursor-e-resize` | `cursor: e-resize` | `utilities` |
| `.cursor-s-resize` | `cursor: s-resize` | `utilities` |
| `.cursor-w-resize` | `cursor: w-resize` | `utilities` |
| `.cursor-ne-resize` | `cursor: ne-resize` | `utilities` |
| `.cursor-nw-resize` | `cursor: nw-resize` | `utilities` |
| `.cursor-se-resize` | `cursor: se-resize` | `utilities` |
| `.cursor-sw-resize` | `cursor: sw-resize` | `utilities` |
| `.cursor-ew-resize` | `cursor: ew-resize` | `utilities` |
| `.cursor-ns-resize` | `cursor: ns-resize` | `utilities` |
| `.cursor-nesw-resize` | `cursor: nesw-resize` | `utilities` |
| `.cursor-nwse-resize` | `cursor: nwse-resize` | `utilities` |
| `.cursor-zoom-in` | `cursor: zoom-in` | `utilities` |
| `.cursor-zoom-out` | `cursor: zoom-out` | `utilities` |

## Field Sizing

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/field-sizing.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.field-sizing-fixed` | `field-sizing: fixed` | `utilities` |
| `.field-sizing-content` | `field-sizing: content` | `utilities` |

## Pointer Events

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/pointer-events.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.pointer-events-auto` | `pointer-events: auto` | `utilities` |
| `.pointer-events-none` | `pointer-events: none` | `utilities` |

## Resize

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/resize.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.resize-none` | `resize: none` | `utilities` |
| `.resize` | `resize: both` | `utilities` |
| `.resize-y` | `resize: vertical` | `utilities` |
| `.resize-x` | `resize: horizontal` | `utilities` |

## Scroll Behavior

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/scroll-behavior.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.scroll-auto` | `scroll-behavior: auto` | `utilities` |
| `.scroll-smooth` | `scroll-behavior: smooth` | `utilities` |

## Scroll Margin

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/scroll-margin.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.scroll-m` | `scroll-margin: calc(var(--spacing) * var(--scroll-m))` | `--scroll-m` | scaled |
| `.[scroll-m]` | `scroll-margin: var(--scroll-m)` | `--scroll-m` | — |
| `.scroll-mt` | `scroll-margin-top: calc(var(--spacing) * var(--scroll-mt))` | `--scroll-mt` | scaled |
| `.[scroll-mt]` | `scroll-margin-top: var(--scroll-mt)` | `--scroll-mt` | — |
| `.scroll-mb` | `scroll-margin-bottom: calc(var(--spacing) * var(--scroll-mb))` | `--scroll-mb` | scaled |
| `.[scroll-mb]` | `scroll-margin-bottom: var(--scroll-mb)` | `--scroll-mb` | — |
| `.scroll-ml` | `scroll-margin-left: calc(var(--spacing) * var(--scroll-ml))` | `--scroll-ml` | scaled |
| `.[scroll-ml]` | `scroll-margin-left: var(--scroll-ml)` | `--scroll-ml` | — |
| `.scroll-mr` | `scroll-margin-right: calc(var(--spacing) * var(--scroll-mr))` | `--scroll-mr` | scaled |
| `.[scroll-mr]` | `scroll-margin-right: var(--scroll-mr)` | `--scroll-mr` | — |
| `.scroll-ms` | `scroll-margin-inline-start: calc(var(--spacing) * var(--scroll-ms))` | `--scroll-ms` | scaled |
| `.[scroll-ms]` | `scroll-margin-inline-start: var(--scroll-ms)` | `--scroll-ms` | — |
| `.scroll-me` | `scroll-margin-inline-end: calc(var(--spacing) * var(--scroll-me))` | `--scroll-me` | scaled |
| `.[scroll-me]` | `scroll-margin-inline-end: var(--scroll-me)` | `--scroll-me` | — |
| `.scroll-mx` | `scroll-margin-inline: calc(var(--spacing) * var(--scroll-mx))` | `--scroll-mx` | scaled |
| `.[scroll-mx]` | `scroll-margin-inline: var(--scroll-mx)` | `--scroll-mx` | — |
| `.scroll-my` | `scroll-margin-block: calc(var(--spacing) * var(--scroll-my))` | `--scroll-my` | scaled |
| `.[scroll-my]` | `scroll-margin-block: var(--scroll-my)` | `--scroll-my` | — |

## Scroll Padding

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/scroll-padding.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.scroll-p` | `scroll-padding: calc(var(--spacing) * var(--scroll-p))` | `--scroll-p` | scaled |
| `.[scroll-p]` | `scroll-padding: var(--scroll-p)` | `--scroll-p` | — |
| `.scroll-pt` | `scroll-padding-top: calc(var(--spacing) * var(--scroll-pt))` | `--scroll-pt` | scaled |
| `.scroll-pb` | `scroll-padding-bottom: calc(var(--spacing) * var(--scroll-pb))` | `--scroll-pb` | scaled |
| `.scroll-pl` | `scroll-padding-left: calc(var(--spacing) * var(--scroll-pl))` | `--scroll-pl` | scaled |
| `.scroll-pr` | `scroll-padding-right: calc(var(--spacing) * var(--scroll-pr))` | `--scroll-pr` | scaled |
| `.scroll-ps` | `scroll-padding-inline-start: calc(var(--spacing) * var(--scroll-ps))` | `--scroll-ps` | scaled |
| `.scroll-pe` | `scroll-padding-inline-end: calc(var(--spacing) * var(--scroll-pe))` | `--scroll-pe` | scaled |
| `.[scroll-pt]` | `scroll-padding-top: var(--scroll-pt)` | `--scroll-pt` | — |
| `.[scroll-pb]` | `scroll-padding-bottom: var(--scroll-pb)` | `--scroll-pb` | — |
| `.[scroll-pl]` | `scroll-padding-left: var(--scroll-pl)` | `--scroll-pl` | — |
| `.[scroll-pr]` | `scroll-padding-right: var(--scroll-pr)` | `--scroll-pr` | — |
| `.[scroll-ps]` | `scroll-padding-inline-start: var(--scroll-ps)` | `--scroll-ps` | — |
| `.[scroll-pe]` | `scroll-padding-inline-end: var(--scroll-pe)` | `--scroll-pe` | — |
| `.scroll-px` | `scroll-padding-inline: calc(var(--spacing) * var(--scroll-px))` | `--scroll-px` | scaled |
| `.scroll-py` | `scroll-padding-block: calc(var(--spacing) * var(--scroll-py))` | `--scroll-py` | scaled |
| `.[scroll-px]` | `scroll-padding-inline: var(--scroll-px)` | `--scroll-px` | — |
| `.[scroll-py]` | `scroll-padding-block: var(--scroll-py)` | `--scroll-py` | — |

## Scroll Snap Align

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/scroll-snap-align.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.snap-start` | `scroll-snap-align: start` | `utilities` |
| `.snap-end` | `scroll-snap-align: end` | `utilities` |
| `.snap-center` | `scroll-snap-align: center` | `utilities` |
| `.snap-align-none` | `scroll-snap-align: none` | `utilities` |

## Scroll Snap Stop

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/scroll-snap-stop.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.snap-normal` | `scroll-snap-stop: normal` | `utilities` |
| `.snap-always` | `scroll-snap-stop: always` | `utilities` |

## Scroll Snap Type

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/scroll-snap-type.css`, `src/css/core-components/scroll-snap-type.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.snap-none` | `scroll-snap-type: none` | `utilities` |
| `.snap-mandatory` | `--tw-scroll-snap-strictness: mandatory` | `utilities` |
| `.snap-proximity` | `--tw-scroll-snap-strictness: proximity` | `utilities` |
| `.snap-x` | `scroll-snap-type: x var(--tw-scroll-snap-strictness)` | `components` |
| `.snap-y` | `scroll-snap-type: y var(--tw-scroll-snap-strictness)` | `components` |
| `.snap-both` | `scroll-snap-type: both var(--tw-scroll-snap-strictness)` | `components` |

## Touch Action

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/touch-action.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.touch-auto` | `touch-action: auto` | `utilities` |
| `.touch-none` | `touch-action: none` | `utilities` |
| `.touch-pan-x` | `touch-action: pan-x` | `utilities` |
| `.touch-pan-left` | `touch-action: pan-left` | `utilities` |
| `.touch-pan-right` | `touch-action: pan-right` | `utilities` |
| `.touch-pan-y` | `touch-action: pan-y` | `utilities` |
| `.touch-pan-up` | `touch-action: pan-up` | `utilities` |
| `.touch-pan-down` | `touch-action: pan-down` | `utilities` |
| `.touch-pinch-zoom` | `touch-action: pinch-zoom` | `utilities` |
| `.touch-manipulation` | `touch-action: manipulation` | `utilities` |

## User Select

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/user-select.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.select-none` | `user-select: none` | `utilities` |
| `.select-text` | `user-select: text` | `utilities` |
| `.select-all` | `user-select: all` | `utilities` |
| `.select-auto` | `user-select: auto` | `utilities` |

## Will Change

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/will-change.css`, `src/css/constants/will-change.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.will-change` | `will-change: var(--will-change)` | `--will-change` | — |

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.will-change-auto` | `will-change: auto` | `utilities` |
| `.will-change-scroll` | `will-change: scroll-position` | `utilities` |
| `.will-change-contents` | `will-change: contents` | `utilities` |
| `.will-change-transform` | `will-change: transform` | `utilities` |

# SVG

> SVG fill, fill opacity, stroke, stroke opacity, and stroke width utilities.

## Fill

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/fill.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.fill` | `fill: var(--fill)` | `--fill` | — |
| `.dark:fill` | `fill: var(--dark-fill)` | `--dark-fill` | dark |

## Fill Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/fill-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.fill/o` | `fill: color-mix(in oklab, var(--fill) var(--fill-o, 100%), transparent)` | `--fill`, `--fill-o` | /o |
| `.dark:fill/o` | `fill: color-mix( in oklab, var(--dark-fill) var(--dark-fill-o, 100%), transparent )` | `--dark-fill`, `--dark-fill-o` | dark, /o |

## Stroke

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/stroke.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.stroke` | `stroke: var(--stroke)` | `--stroke` | — |
| `.dark:stroke` | `stroke: var(--dark-stroke)` | `--dark-stroke` | dark |

## Stroke Opacity

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/stroke-opacity.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.stroke/o` | `stroke: color-mix( in oklab, var(--stroke) var(--stroke-o, 100%), transparent )` | `--stroke`, `--stroke-o` | /o |
| `.dark:stroke/o` | `stroke: color-mix( in oklab, var(--dark-stroke) var(--dark-stroke-o, 100%), transparent )` | `--dark-stroke`, `--dark-stroke-o` | dark, /o |

## Stroke Width

> responsive (`sm:`–`2xl:`) · sources: `src/css/value-driven/stroke-width.css`

### Value-driven

| Selector | Style | Variables | Flags |
| --- | --- | --- | --- |
| `.stroke-w` | `stroke-width: var(--stroke-w)` | `--stroke-w` | — |

# Accessibility

> Forced-colors media adjustment utilities.

## Forced Color Adjust

> responsive (`sm:`–`2xl:`) · sources: `src/css/constants/forced-color-adjust.css`

### Constants

| Selector | Style | Layer |
| --- | --- | --- |
| `.forced-color-adjust-auto` | `forced-color-adjust: auto` | `utilities` |
| `.forced-color-adjust-none` | `forced-color-adjust: none` | `utilities` |
