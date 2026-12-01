# Form — CSS Classes

> Part of the [Form](https://next.0build.dev/docs/components/form.md) reference.

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-checkbox` | `element` | `.z-input` | Native checkbox styled as a custom square; the check and indeterminate marks come from background images. |
| `.z-fieldset` | `element` | `.z-input` | Fieldset wrapper with `min-width: 0` so it can shrink inside flex/grid layouts. |
| `.z-form-blank` | `element` | `.z-input` | Removes an input's background, border, and shadow, and suppresses the focus outline. |
| `.z-form-custom` | `element` | `.z-input` | Wrapper that overlays a native `<select>` or file `<input>` transparently on top of custom-styled content. |
| `.z-form-danger` | `modifier` | `.z-input` | Marks a field invalid: switches the focus ring (and radio-card border) to the danger color. |
| `.z-form-help` | `element` | `.z-input` | Small helper text below a field. |
| `.z-form-icon` | `modifier` | `.z-input` | Icon positioned inside an input's leading edge; the input pads itself to make room. |
| `.z-form-icon-flip` | `element` | `.z-input` | Moves the form icon to the trailing edge of the input. |
| `.z-form-label` | `element` | `.z-input` | Field label typography. |
| `.z-form-label-required` | `element` | `.z-input` | Appends a danger-colored asterisk to a required field's label. |
| `.z-form-large` | `modifier` | `.z-input` | Large control size: taller height and larger padding. |
| `.z-form-medium` | `modifier` | `.z-input` | Medium (default) control size. |
| `.z-form-small` | `modifier` | `.z-input` | Small control size with smaller font and line height. |
| `.z-form-stacked` | `element` | `.z-input` | Stacks labels above their fields by making `.z-form-label` block-level. |
| `.z-form-xsmall` | `modifier` | `.z-input` | Extra-small control size with smaller font and line height. |
| `.z-inline` | `element` | `.z-input` | Inline-block wrapper that keeps an input and its icon aligned on one line. |
| `.z-input` | `root` | `.z-input` | Root class for native text inputs; also the shared base style for selects, textareas, fake inputs, and radio cards. |
| `.z-input-fake` | `element` | `.z-input` | Non-input element styled to look like an input, such as a custom select trigger. |
| `.z-radio` | `element` | `.z-input` | Native radio styled as a custom circle; the checked dot comes from a background image. |
| `.z-radio-card` | `modifier` | `.z-input` | Selectable card wrapping a radio/checkbox with a label and description; highlights its border when checked. |
| `.z-radio-card-body` | `element` | `.z-input` | Text column of a radio card, holding the label and description. |
| `.z-radio-card-control` | `element` | `.z-input` | Leading column of a radio card that holds and vertically centers the radio/checkbox. |
| `.z-radio-card-description` | `element` | `.z-input` | Muted description text inside a radio card. |
| `.z-radio-card-label` | `element` | `.z-input` | Label text inside a radio card. |
| `.z-range` | `element` | `.z-input` | Native range slider with a custom track and thumb. |
| `.z-select` | `element` | `.z-input` | Native `<select>` styled to match inputs; single selects drop the native arrow, while `multiple`/`size` selects grow and resize vertically. |
| `.z-textarea` | `element` | `.z-input` | Native textarea styled to match inputs, with a two-line minimum height. |
| `.z-toggle-field` | `element` | `.z-input` | Row pairing a label/description with a toggle switch, spaced apart and clickable as a whole. |
| `.z-toggle-field-body` | `element` | `.z-input` | Text column of a toggle field, holding the label and description. |
| `.z-toggle-field-control` | `element` | `.z-input` | Trailing column of a toggle field that holds and centers the switch. |
| `.z-toggle-field-description` | `element` | `.z-input` | Muted description text inside a toggle field. |
| `.z-toggle-field-label` | `element` | `.z-input` | Label text inside a toggle field. |
| `.z-toggle-switch` | `element` | `.z-input` | Checkbox styled as a sliding toggle switch. |
| `.z-toggle-switch-danger` | `element` | `.z-input` | Colors the checked toggle switch with the danger color. |
| `.z-toggle-switch-primary` | `element` | `.z-input` | Colors the checked toggle switch with the primary color. |
