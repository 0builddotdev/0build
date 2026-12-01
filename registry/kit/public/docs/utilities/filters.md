# Utilities — Filters

> Element filters and backdrop filters (blur, brightness, contrast, grayscale, hue-rotate, invert, saturate, sepia).

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/filters.json](https://next.0build.dev/registry/utilities/filters.json)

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
