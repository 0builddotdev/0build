# Utilities — Flex & Grid

> Flexbox direction, wrapping, grow/shrink, grid tracks, gaps, alignment, and ordering.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/flex-grid.json](https://next.0build.dev/registry/utilities/flex-grid.json)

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
