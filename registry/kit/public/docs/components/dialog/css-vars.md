# Dialog — CSS Variables

> Part of the [Dialog](https://next.0build.dev/docs/components/dialog.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-modal-dialog-border-color` | `var(--z-border)` | `.z-modal-dialog` | `border-color` | Border base color, mixed with transparency using `--z-modal-dialog-border-color-o`. |
| `--z-modal-dialog-border-color-o` | `var(--z-border-o)` | `.z-modal-dialog` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-modal-dialog-border-width` | `1px` | `.z-modal-dialog` | `border-width` | Border width of the panel. |
| `--z-modal-dialog-transform` | `scale(0.96)` | `.z-modal-dialog` | `transform` | Initial transform of the closed panel (animated to identity on open). |
| `--z-modal-dialog-transition` | `0.12s cubic-bezier(0.16, 1, 0.3, 1)` | `.z-modal-dialog` | `transition` | Transition timing of the panel opacity/transform. |
| `--z-modal-dialog-width` | `32rem` | `.z-modal-dialog` | `width` | Width of the dialog panel (max 100% of the overlay). |
| `--z-modal-overlay-bg` | `#000` | `.z-modal` | `background-color` | Backdrop base color, mixed with transparency using `--z-modal-overlay-bg-o`. |
| `--z-modal-overlay-bg-o` | `80%` | `.z-modal` | `background-color` | Backdrop opacity percentage used in the background mix. |
| `--z-modal-overlay-blur` | `var(--z-global-blur)` | `.z-modal` | `-webkit-backdrop-filter`, `backdrop-filter` | Backdrop blur radius used by `.z-modal-blur`. |
| `--z-modal-padding` | `1rem` | `.z-modal` | `padding`, `padding-top` | Base padding shared by the overlay and panel sections. |
| `--z-modal-padding-body` | `var(--z-modal-padding)` | `.z-modal` | `padding` | Padding of the body section. |
| `--z-modal-padding-bottom-scrollable` | `0` | `.z-modal` | `padding-bottom` | Bottom padding of a scrollable body directly after the header. |
| `--z-modal-padding-footer` | `var(--z-modal-padding)` | `.z-modal` | `padding` | Padding of the footer section. |
| `--z-modal-padding-header` | `var(--z-modal-padding)` | `.z-modal` | `padding` | Padding of the header section. |
| `--z-modal-padding-top-after-header` | `0` | `.z-modal` | `padding-top` | Top padding of a footer that follows a header (no body between). |
| `--z-modal-padding-top-after-scrollable` | `var(--z-modal-padding)` | `.z-modal` | `padding-top` | Top padding of a footer directly after a scrollable body. |
| `--z-modal-padding-top-between` | `0` | `.z-modal` | `padding-top` | Top padding of a section directly following another section. |
| `--z-modal-radius` | `var(--z-global-radius)` | `.z-modal` | `border-radius` | Corner radius of the dialog panel. |
| `--z-modal-title-line-height` | `1` | `.z-modal-title` | `line-height` | Line height of the dialog title. |
| `--z-modal-title-size` | `1.125rem` | `.z-modal-title` | `font-size` | Font size of the dialog title. |
| `--z-modal-title-tracking` | `-0.025em` | `.z-modal-title` | `letter-spacing` | Letter spacing of the dialog title. |
| `--z-modal-title-weight` | `600` | `.z-modal-title` | `font-weight` | Font weight of the dialog title. |
| `--z-modal-transition` | `opacity 0.12s cubic-bezier(0.16, 1, 0.3, 1)` | `.z-modal` | `transition` | Transition of the overlay opacity. |
| `--z-modal-z-index` | `1010` | `.z-modal` | `z-index` | Stacking order of the overlay. |
