# Pagination — CSS Variables

> Part of the [Pagination](https://next.0build.dev/docs/components/pagination.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-pagination-gap` | `calc(var(--z-global-font-size) * 0.25)` | `.z-pagination` | `gap` | Gap between pagination items. |
| `--z-pagination-item-bg` | `var(--z-bg)` | `.z-pagination-default > * > *` | `background-color` | Item background base color, mixed with transparency using `--z-pagination-item-bg-o`. |
| `--z-pagination-item-bg-o` | `100%` | `.z-pagination-default > * > *` | `background-color` | Item background opacity percentage used in the mix. |
| `--z-pagination-item-border-color` | `var(--z-border)` | `.z-pagination-default > * > *` | `border-color` | Item border base color, mixed with transparency using `--z-pagination-item-border-color-o`. |
| `--z-pagination-item-border-color-o` | `var(--z-border-o)` | `.z-pagination-default > * > *` | `border-color` | Item border opacity percentage used in the mix. |
| `--z-pagination-item-color` | `var(--z-bg-f)` | `.z-pagination-default > * > *` | `color` | Item text base color, mixed with transparency using `--z-pagination-item-color-o`. |
| `--z-pagination-item-color-o` | `100%` | `.z-pagination-default > * > *` | `color` | Item text opacity percentage used in the mix. |
| `--z-pagination-item-font-size` | `var(--z-global-font-size)` | `.z-pagination` | `font-size` | Font size of pagination items. |
| `--z-pagination-item-font-weight` | `500` | `.z-pagination` | `font-weight` | Font weight of pagination items. |
| `--z-pagination-item-gap` | `calc(var(--z-global-font-size) * 0.5)` | `.z-pagination` | `gap` | Gap inside an item (icon + text). |
| `--z-pagination-item-height` | `calc( var(--z-global-font-size) * var(--z-interactive-height-multiplier) )` | `.z-pagination` | `height` | Height of pagination items. |
| `--z-pagination-item-hover-bg` | `var(--z-accent)` | `.z-pagination-default > * > *` | `background-color` | Hover background base color, mixed with transparency using `--z-pagination-item-hover-bg-o`. |
| `--z-pagination-item-hover-bg-o` | `4%` | `.z-pagination-default > * > *` | `background-color` | Hover background opacity percentage used in the mix. |
| `--z-pagination-item-hover-color` | `var(--z-accent-f)` | `.z-pagination-default > * > *` | `color` | Hover text base color, mixed with transparency using `--z-pagination-item-hover-color-o`. |
| `--z-pagination-item-hover-color-o` | `100%` | `.z-pagination-default > * > *` | `color` | Hover text opacity percentage used in the mix. |
| `--z-pagination-item-icon-size` | `calc(var(--z-global-font-size) * 1)` | `.z-pagination` | `height`, `width` | Size of icons inside items. |
| `--z-pagination-item-line-height` | `var(--z-global-line-height)` | `.z-pagination` | `line-height` | Line height of pagination items. |
| `--z-pagination-item-padding` | `var(--z-pagination-item-padding-block) var(--z-pagination-item-padding-inline)` | `.z-pagination` | `padding` | Padding of pagination items. |
| `--z-pagination-item-padding-block` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-block-multiplier) )` | `.z-pagination` | `padding` | Block padding of pagination items. |
| `--z-pagination-item-padding-inline` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-inline-multiplier) )` | `.z-pagination` | `padding` | Inline padding of pagination items. |
| `--z-pagination-item-radius` | `var(--z-global-radius)` | `.z-pagination` | `border-radius` | Corner radius of pagination items. |
| `--z-pagination-item-shadow` | `var(--z-global-shadow-small)` | `.z-pagination` | `box-shadow` | Box shadow of pagination items. |
