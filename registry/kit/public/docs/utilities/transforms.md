# Utilities — Transforms

> 2D/3D transforms: translate, rotate, scale, skew, perspective, transform origin, and backface visibility.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/transforms.json](https://next.0build.dev/registry/utilities/transforms.json)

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
