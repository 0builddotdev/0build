# Utilities — Borders

> Border radius, width, color, style, dividers, and outline utilities.

- Compact index: [utilities.compact.md](https://next.0build.dev/docs/utilities.compact.md)
- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- JSON: [utilities/borders.json](https://next.0build.dev/registry/utilities/borders.json)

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
