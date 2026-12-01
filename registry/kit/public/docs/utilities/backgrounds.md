# Utilities — Backgrounds

> Background colors, opacity mixes, gradients, images, attachment, clip, origin, position, repeat, and size.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/backgrounds.json](https://next.0build.dev/registry/utilities/backgrounds.json)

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
