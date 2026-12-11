# PIN Input — CSS Variables

> Part of the [PIN Input](https://0build.dev/docs/components/input-pin.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-input-pin-bg` | `var(--z-form-input-bg)` | `.z-input-pin` | `background-color` | Background of each field; defaults to `--z-form-input-bg`. |
| `--z-input-pin-focus-ring-color` | `var(--z-focus)` | `.z-input-pin` | `outline-color` | Focus ring base color, mixed with transparency using `--z-input-pin-focus-ring-color-o`. |
| `--z-input-pin-focus-ring-color-o` | `100%` | `.z-input-pin` | `outline-color` | Focus ring opacity percentage used in the mix. |
| `--z-input-pin-input-border-color` | `var(--z-input)` | `.z-input-pin input` | `border-color` | Field border base color, mixed with transparency using `--z-input-pin-input-border-color-o`. |
| `--z-input-pin-input-border-color-o` | `var(--z-input-o)` | `.z-input-pin input` | `border-color` | Field border opacity percentage used in the mix. |
| `--z-input-pin-radius` | `var(--z-form-input-radius)` | `.z-input-pin` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius of the fields. |
| `--z-input-pin-separated-gap` | `0.5rem` | `.z-input-pin.z-input-pin-separated` | `gap` | Gap between separated fields. |
| `--z-input-pin-separated-input-shadow` | `var(--z-form-input-shadow)` | `.z-input-pin.z-input-pin-separated` | `box-shadow` | Box shadow of each separated field. |
| `--z-input-pin-shadow` | `var(--z-form-input-shadow)` | `.z-input-pin` | `box-shadow` | Box shadow of the joined field. |
