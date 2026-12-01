# Utilities — Spacing

> Scaled and raw margin, padding, and child spacing utilities.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/spacing.json](https://next.0build.dev/registry/utilities/spacing.json)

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
