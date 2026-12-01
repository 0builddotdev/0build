# Utilities — Tables

> Table border collapse, border spacing, caption placement, and layout algorithm.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/tables.json](https://next.0build.dev/registry/utilities/tables.json)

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
