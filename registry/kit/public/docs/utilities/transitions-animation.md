# Utilities — Transitions & Animation

> CSS animations and transition property, duration, delay, timing function, and behavior.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/transitions-animation.json](https://next.0build.dev/registry/utilities/transitions-animation.json)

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
