# Rich Text Editor — CSS Variables

> Part of the [Rich Text Editor](https://0build.dev/docs/components/rte.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-rte-bg` | `var(--z-form-input-bg)` | `.z-rte` | `background-color` | Background of the editor; defaults to `--z-form-input-bg`. |
| `--z-rte-editor-border-color` | `var(--z-input)` | `.z-rte` | — | Editable region border base color, mixed with transparency using `--z-rte-editor-border-color-o`. |
| `--z-rte-editor-border-color-o` | `var(--z-input-o)` | `.z-rte` | — | Editable region border opacity percentage used in the mix. |
| `--z-rte-editor-color` | `var(--z-bg-f)` | `.z-rte` | — | Editable region text base color, mixed with transparency using `--z-rte-editor-color-o`. |
| `--z-rte-editor-color-o` | `100%` | `.z-rte` | — | Editable region text opacity percentage used in the mix. |
| `--z-rte-focus-ring-color` | `var(--z-focus)` | `.z-rte` | — | Focus ring base color, mixed with transparency using `--z-rte-focus-ring-color-o`. |
| `--z-rte-focus-ring-color-o` | `100%` | `.z-rte` | — | Focus ring opacity percentage used in the mix. |
| `--z-rte-footer-border-color` | `var(--z-border)` | `.z-rte` | `border-color` | Footer border base color, mixed with transparency using `--z-rte-footer-border-color-o`. |
| `--z-rte-footer-border-color-o` | `var(--z-border-o)` | `.z-rte` | `border-color` | Footer border opacity percentage used in the mix. |
| `--z-rte-header-border-color` | `var(--z-border)` | `.z-rte` | `border-color` | Header border base color, mixed with transparency using `--z-rte-header-border-color-o`. |
| `--z-rte-header-border-color-o` | `var(--z-border-o)` | `.z-rte` | `border-color` | Header border opacity percentage used in the mix. |
| `--z-rte-radius` | `var(--z-form-input-radius)` | `.z-rte` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` | Corner radius of the editor; defaults to `--z-form-input-radius`. |
