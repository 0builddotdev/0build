# Command — CSS Variables

> Part of the [Command](https://next.0build.dev/docs/components/command.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-cmd-bg` | `color-mix(in srgb, var(--z-muted) calc(var(--z-muted-o) * 0.75), var(--z-bg))` | `.z-cmd` | `background-color` | Background of the palette surface. |
| `--z-cmd-border-color` | `var(--z-border)` | `.z-cmd` | `border-block-end`, `box-shadow` | Border and shadow color of the search divider. |
| `--z-cmd-border-color-o` | `var(--z-border-o)` | `.z-cmd` | `border-block-end`, `box-shadow` | Opacity applied to the divider border color. |
| `--z-cmd-empty-padding` | `2.5rem 1rem` | `.z-cmd` | `padding` | Padding of the empty-state message. |
| `--z-cmd-list-max-height` | `18rem` | `.z-cmd` | `max-height` | Maximum height of the results list before it scrolls. |
| `--z-cmd-offset-top` | `10vh` | `.z-cmd` | `margin-block-start` | Top offset of the palette from the viewport edge. |
| `--z-cmd-panel-bg` | `var(--z-drop)` | `.z-cmd` | `background-color` | Background of the panel. |
| `--z-cmd-panel-color` | `var(--z-drop-f)` | `.z-cmd` | `color` | Text color of the panel. |
| `--z-cmd-panel-radius` | `0.75rem` | `.z-cmd` | `border-end-end-radius`, `border-end-start-radius` | Bottom corner radius of the panel. |
| `--z-cmd-radius` | `0.875rem` | `.z-cmd` | `border-radius` | Corner radius of the dialog. |
| `--z-cmd-shadow` | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` | `.z-cmd` | `box-shadow` | Drop shadow of the dialog. |
| `--z-cmd-width` | `34rem` | `.z-cmd` | — | Width of the palette dialog; feeds `--z-modal-dialog-width`. |
