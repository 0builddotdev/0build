# Key-Value Editor — CSS Variables

> Part of the [Key-Value Editor](https://0build.dev/docs/components/keyval.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-kv-add-border-color` | `var(--z-input)` | `.z-kv-add-button` | `border-color` | Add button dashed border base color. |
| `--z-kv-add-border-color-o` | `var(--z-input-o)` | `.z-kv-add-button` | `border-color` | Add button dashed border opacity. |
| `--z-kv-border-color` | `var(--z-border)` | `.z-kv` | `border-color` | Border base color, mixed with transparency using `--z-kv-border-color-o`. |
| `--z-kv-border-color-o` | `10%` | `.z-kv` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-kv-column-gap` | `0.75rem` | `.z-kv` | `gap` | Horizontal gap between columns. |
| `--z-kv-field-actions-gap` | `0.25rem` | `.z-kv-field` | `column-gap` | Gap between inline field actions. |
| `--z-kv-field-actions-padding` | `0.25rem` | `.z-kv-field` | `padding-inline-end` | End padding of the inline field actions. |
| `--z-kv-field-bg` | `var(--z-form-input-bg)` | `.z-kv-field` | `background-color` | Background of value fields; defaults to `--z-form-input-bg`. |
| `--z-kv-field-border-color` | `var(--z-input)` | `.z-kv-field` | `border-color` | Value field border base color. |
| `--z-kv-field-border-color-o` | `var(--z-input-o)` | `.z-kv-field` | `border-color` | Value field border opacity. |
| `--z-kv-field-focus-ring-color` | `var(--z-focus)` | `.z-kv-field` | `outline-color` | Value field focus ring base color (switches to danger when the inner field has `z-form-danger`). |
| `--z-kv-field-focus-ring-color-o` | `100%` | `.z-kv-field` | `outline-color` | Value field focus ring opacity. |
| `--z-kv-field-height` | `calc(var(--z-global-font-size) * var(--z-interactive-height-multiplier))` | `.z-kv` | `height`, `min-height` | Single-line field height used to align row actions. |
| `--z-kv-key-column` | `minmax(0, 1fr)` | `.z-kv` | `grid-template-columns` | Grid track size of the key column. |
| `--z-kv-padding` | `1.25rem` | `.z-kv` | `padding` | Inner padding of the editor. |
| `--z-kv-row-gap` | `0.75rem` | `.z-kv` | `gap`, `margin-top` | Vertical gap between rows. |
| `--z-kv-value-column` | `minmax(0, 2fr)` | `.z-kv` | `grid-template-columns` | Grid track size of the value column. |
