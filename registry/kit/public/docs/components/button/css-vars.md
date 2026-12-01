# Button — CSS Variables

> Part of the [Button](https://next.0build.dev/docs/components/button.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-button-bg` | `var(--z-bg)` | `.z-button` | `background-color` | Background color of the button. |
| `--z-button-bg-o` | `100%` | `.z-button` | `background-color` | Opacity applied to the background color. |
| `--z-button-border` | `var(--z-border)` | `.z-button` | `border-color` | Border color. |
| `--z-button-border-o` | `var(--z-border-o)` | `.z-button` | `border-color` | Opacity applied to the border color. |
| `--z-button-color` | `var(--z-bg-f)` | `.z-button` | `color` | Text and icon color. |
| `--z-button-disabled-o` | `50%` | `.z-button` | `opacity` | Opacity of disabled buttons. |
| `--z-button-font-size` | `var(--z-global-font-size)` | `.z-button` | `font-size` | Label font size. |
| `--z-button-font-weight` | `500` | `.z-button` | `font-weight` | Label font weight. |
| `--z-button-height` | `calc(var(--z-global-font-size) * var(--z-interactive-height-multiplier))` | `.z-button` | `height` | Button height, derived from the font size and the interactive height multiplier. |
| `--z-button-hover-bg` | `var(--z-accent)` | `.z-button` | `background-color` | Background color on hover. |
| `--z-button-hover-bg-o` | `4%` | `.z-button` | `background-color` | Opacity applied to the hover background color. |
| `--z-button-hover-color` | `var(--z-accent-f)` | `.z-button` | `color` | Text and icon color on hover. |
| `--z-button-icon-size` | `1rem` | `.z-button` | `height`, `width` | Width and height of icons inside the button. |
| `--z-button-line-height` | `var(--z-global-line-height)` | `.z-button` | `line-height` | Label line height. |
| `--z-button-padding` | `var(--z-button-padding-block) var(--z-button-padding-inline)` | `.z-button` | `padding` | Shorthand padding assembled from the block and inline padding variables. |
| `--z-button-padding-block` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-block-multiplier) )` | `.z-button` | `padding` | Vertical padding; feeds `--z-button-padding`. |
| `--z-button-padding-inline` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-inline-multiplier) )` | `.z-button` | `padding` | Horizontal padding; feeds `--z-button-padding`. |
| `--z-button-radius` | `var(--z-global-radius)` | `.z-button` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius. |
| `--z-button-shadow` | `var(--z-global-shadow-small)` | `.z-button` | `box-shadow` | Box shadow. |
