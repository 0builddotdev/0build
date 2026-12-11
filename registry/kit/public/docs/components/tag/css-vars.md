# Tag — CSS Variables

> Part of the [Tag](https://0build.dev/docs/components/tag.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-tag-bg` | `transparent` | `.z-tag` | `background-color` | Background base color, mixed with transparency using `--z-tag-bg-o`. |
| `--z-tag-bg-o` | `0%` | `.z-tag` | `background-color` | Background opacity percentage used in the mix. |
| `--z-tag-border-color` | `var(--z-border)` | `.z-tag` | `border` | Border base color, mixed with transparency using `--z-tag-border-color-o`. |
| `--z-tag-border-color-o` | `var(--z-border-o)` | `.z-tag` | `border` | Border opacity percentage used in the mix. |
| `--z-tag-border-width` | `0px` | `.z-tag` | `border` | Border width; `0px` by default, set it to draw a ring. |
| `--z-tag-color` | `var(--z-bg-f)` | `.z-tag` | `color` | Text base color, mixed with transparency using `--z-tag-color-o`. |
| `--z-tag-color-o` | `100%` | `.z-tag` | `color` | Text opacity percentage used in the mix. |
| `--z-tag-font-size` | `var(--z-global-font-size-small)` | `.z-tag` | `font-size` | Font size of the tag text. |
| `--z-tag-gap` | `0.5rem` | `.z-tag` | `gap` | Gap between tag content (text, icons, remove button). |
| `--z-tag-height` | `1.75rem` | `.z-tag` | `min-height` | Minimum height of the tag. |
| `--z-tag-hover-duration` | `150ms` | `.z-tag` | `transition-duration` | Duration of the hover transition. |
| `--z-tag-hover-opacity` | `0.8` | `.z-tag` | `opacity` | Opacity applied while hovered. |
| `--z-tag-line-height` | `var(--z-global-line-height-small)` | `.z-tag` | `line-height` | Line height of the tag text. |
| `--z-tag-padding` | `0.25rem 0.5rem` | `.z-tag` | `padding` | Inner padding of the tag. |
| `--z-tag-radius` | `var(--z-global-radius-small)` | `.z-tag` | `border-radius` | Corner radius of the tag. |
