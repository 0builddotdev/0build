# Utilities — Effects

> Box shadows, rings, inset rings, opacity, blend modes, and CSS masks.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/effects.json](https://next.0build.dev/registry/utilities/effects.json)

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
