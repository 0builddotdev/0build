# Tooltip — CSS Variables

> Part of the [Tooltip](https://next.0build.dev/docs/components/tooltip.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-tooltip-bg` | `var(--z-primary)` | `.z-tooltip` | `background-color` | Background base color, mixed with transparency using `--z-tooltip-bg-o`. |
| `--z-tooltip-bg-o` | `100%` | `.z-tooltip` | `background-color` | Background opacity percentage used in the background color mix. |
| `--z-tooltip-blur` | `var(--z-global-blur)` | `.z-tooltip` | `-webkit-backdrop-filter`, `backdrop-filter` | Backdrop blur radius used by `.z-tooltip-blur`. |
| `--z-tooltip-color` | `var(--z-primary-f)` | `.z-tooltip` | `color` | Text base color, mixed with transparency using `--z-tooltip-color-o`. |
| `--z-tooltip-color-o` | `100%` | `.z-tooltip` | `color` | Text opacity percentage used in the text color mix. |
| `--z-tooltip-font-size` | `0.75rem` | `.z-tooltip` | `font-size` | Font size of the tooltip text. |
| `--z-tooltip-line-height` | `1rem` | `.z-tooltip` | `line-height` | Line height of the tooltip text. |
| `--z-tooltip-max-width` | `208px` | `.z-tooltip` | `max-width` | Maximum width of the tooltip box; text wraps at this width. |
| `--z-tooltip-padding` | `0.375rem 0.75rem` | `.z-tooltip` | `padding` | Inner padding of the tooltip box. |
| `--z-tooltip-radius` | `var(--z-global-radius)` | `.z-tooltip` | `border-radius` | Corner radius of the tooltip box. |
| `--z-tooltip-shadow` | `var(--z-global-shadow-small)` | `.z-tooltip` | `box-shadow` | Box shadow of the tooltip box. |
| `--z-tooltip-slide-x` | `0` | `.z-tooltip[data-side='top']` | — | Horizontal enter-slide offset for the current side, used by the `z-tooltip-in` keyframes. |
| `--z-tooltip-slide-y` | `4px` | `.z-tooltip[data-side='top']` | — | Vertical enter-slide offset for the current side, used by the `z-tooltip-in` keyframes. |
| `--z-tooltip-z-index` | `1030` | `.z-tooltip` | `z-index` | Stacking order of the tooltip element. |
