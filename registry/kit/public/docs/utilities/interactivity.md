# Utilities — Interactivity

> Accent/caret colors, appearance, color scheme, cursor, pointer events, resize, scroll snap, touch action, and will-change.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/interactivity.json](https://next.0build.dev/registry/utilities/interactivity.json)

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
