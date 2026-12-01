# Form — CSS Variables

> Part of the [Form](https://next.0build.dev/docs/components/form.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-form-checkbox-image` | `` | `.z-checkbox:checked` | `background-image` | Background image drawn for a checked checkbox (the check mark). |
| `--z-form-checkbox-image-indeterminate` | `` | `.z-checkbox:indeterminate` | `background-image` | Background image drawn for an indeterminate checkbox (the dash). |
| `--z-form-danger-ring-color` | `var(--z-danger)` | `.z-form-danger:focus` | `outline-color` | Focus ring color for fields marked `.z-form-danger`. |
| `--z-form-danger-ring-color-o` | `100%` | `.z-form-danger:focus` | `outline-color` | Opacity applied to the danger focus ring color. |
| `--z-form-focus-ring-color` | `var(--z-focus)` | `.z-input:focus, .z-select:focus, .z-textarea:focus, .z-input-fake:focus` | `outline`, `outline-color` | Focus ring color for inputs, selects, textareas, and fake inputs. |
| `--z-form-focus-ring-color-o` | `100%` | `.z-input:focus, .z-select:focus, .z-textarea:focus, .z-input-fake:focus` | `outline`, `outline-color` | Opacity applied to the focus ring color. |
| `--z-form-icon-width` | `2.5rem` | `.z-form-icon, .z-input` | `padding-left`, `padding-right`, `width` | Width reserved for a leading or trailing form icon; the input pads itself by this amount. |
| `--z-form-input-bg` | `transparent` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `background-color` | Background color of inputs, selects, textareas, fake inputs, and radio cards. |
| `--z-form-input-border-color` | `var(--z-input)` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `border-color` | Border color of the shared input base. |
| `--z-form-input-border-color-o` | `var(--z-input-o)` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `border-color` | Opacity applied to the input border color. |
| `--z-form-input-color` | `var(--z-bg-f)` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `color` | Text color of the shared input base. |
| `--z-form-input-color-o` | `100%` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `color` | Opacity applied to the input text color. |
| `--z-form-input-font-size` | `var(--z-global-font-size-small)` | `.z-form-xsmall` | `font-size` | Font size of controls; overridden by the small and extra-small size variants. |
| `--z-form-input-height` | `calc(var(--z-global-font-size) * var(--z-interactive-height-multiplier))` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `height` | Computed control height from the global font size and the interactive height multiplier. |
| `--z-form-input-line-height` | `var(--z-global-line-height-small)` | `.z-form-xsmall` | `line-height` | Line height of controls; overridden by the small and extra-small size variants. |
| `--z-form-input-padding` | `var(--z-form-input-padding-block) var(--z-form-input-padding-inline)` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `padding` | Shorthand padding of the shared input base, composed from the block and inline padding variables. |
| `--z-form-input-padding-block` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-block-multiplier) )` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `padding` | Block (vertical) padding of controls, derived from the interactive padding multiplier. |
| `--z-form-input-padding-inline` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-inline-multiplier) )` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `padding` | Inline (horizontal) padding of controls, derived from the interactive padding multiplier. |
| `--z-form-input-radius` | `` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `border-radius` | Corner radius of the shared input base; supplied by the theme. |
| `--z-form-input-shadow` | `` | `.z-input, .z-select, .z-textarea, .z-input-fake, .z-radio-card` | `box-shadow` | Box shadow of the shared input base; supplied by the theme. |
| `--z-form-radio-border-color` | `var(--z-input)` | `.z-radio, .z-checkbox` | `border` | Border color of radios and checkboxes. |
| `--z-form-radio-border-color-o` | `var(--z-input-o)` | `.z-radio, .z-checkbox` | `border` | Opacity applied to the radio/checkbox border color. |
| `--z-form-radio-focus-ring-color` | `var(--z-form-radio-checked-border-color)` | `.z-radio:focus, .z-checkbox:focus` | `outline` | Focus ring color for radios and checkboxes; defaults to the checked border color. |
| `--z-form-radio-focus-ring-color-o` | `30%` | `.z-radio:focus, .z-checkbox:focus` | `outline` | Opacity applied to the radio/checkbox focus ring color. |
| `--z-form-radio-image` | `` | `.z-radio:checked` | `background-image` | Background image drawn for a checked radio (the dot). |
| `--z-form-radio-indeterminate-bg` | `var(--z-muted)` | `.z-checkbox:indeterminate` | `background-color` | Background color of an indeterminate checkbox. |
| `--z-form-radio-indeterminate-bg-o` | `8%` | `.z-checkbox:indeterminate` | `background-color` | Opacity applied to the indeterminate background color. |
| `--z-form-radio-indeterminate-border-color` | `var(--z-muted)` | `.z-checkbox:indeterminate` | `border-color` | Border color of an indeterminate checkbox. |
| `--z-form-radio-indeterminate-border-color-o` | `32%` | `.z-checkbox:indeterminate` | `border-color` | Opacity applied to the indeterminate border color. |
| `--z-form-radio-radius` | `` | `.z-radio, .z-checkbox` | `border-radius` | Corner radius of radios and checkboxes; supplied by the theme (radios override it to a circle). |
| `--z-form-radio-shadow` | `` | `.z-radio, .z-checkbox` | `box-shadow` | Box shadow of radios and checkboxes; supplied by the theme. |
| `--z-form-toggle-switch-shadow` | `` | `.z-toggle-switch` | `box-shadow` | Box shadow of the toggle switch; supplied by the theme. |
| `--z-radio-card-checked-border-color` | `var(--z-bg-f)` | `.z-radio-card` | — | Border color token for a checked radio card, overridden by `.z-form-danger`; currently declared but not consumed by any rule. |
| `--z-radio-card-gap` | `0.5rem` | `.z-radio-card` | `column-gap` | Gap between a radio card's control and its text column. |
| `--z-range-thumb-bg` | `var(--z-bg)` | `.z-range` | `background-color` | Background color of the range thumb. |
| `--z-range-thumb-bg-o` | `100%` | `.z-range` | `background-color` | Opacity applied to the range thumb color. |
| `--z-range-thumb-border-color` | `var(--z-primary)` | `.z-range` | `border`, `border-color` | Border color of the range thumb. |
| `--z-range-thumb-border-color-o` | `50%` | `.z-range` | `border`, `border-color` | Opacity applied to the range thumb border color. |
| `--z-range-thumb-margin-top` | `-7px` | `.z-range` | `margin-top` | Vertical offset that centers the range thumb on the track. |
| `--z-range-thumb-radius` | `500px` | `.z-range` | `border-radius` | Corner radius of the range thumb. |
| `--z-range-thumb-size` | `1rem` | `.z-range` | `height`, `width` | Height and width of the range thumb. |
| `--z-range-track-bg` | `var(--z-primary)` | `.z-range` | `background-color` | Background color of the range track. |
| `--z-range-track-bg-o` | `20%` | `.z-range` | `background-color` | Opacity applied to the range track color. |
| `--z-range-track-height` | `3px` | `.z-range` | `height` | Height of the range track. |
| `--z-range-track-radius` | `500px` | `.z-range` | `border-radius` | Corner radius of the range track. |
| `--z-toggle-field-gap` | `1rem` | `.z-toggle-field` | `column-gap` | Gap between a toggle field's text and its switch. |
| `--z-toggle-switch-bg` | `var(--z-input)` | `.z-toggle-switch` | `background-color` | Background color of the unchecked toggle switch track. |
| `--z-toggle-switch-bg-o` | `var(--z-input-o)` | `.z-toggle-switch` | `background-color` | Opacity applied to the toggle switch track color. |
| `--z-toggle-switch-height` | `1.25rem` | `.z-toggle-switch` | `height` | Height of the toggle switch track. |
| `--z-toggle-switch-knob-bg` | `var(--z-bg)` | `.z-toggle-switch` | `background-color` | Background color of the toggle switch knob. |
| `--z-toggle-switch-knob-bg-o` | `100%` | `.z-toggle-switch` | `background-color` | Opacity applied to the toggle switch knob color. |
| `--z-toggle-switch-width` | `2.25rem` | `.z-toggle-switch` | `width` | Width of the toggle switch track. |
