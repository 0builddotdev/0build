# Form (`.z-input`)

> Styling for native form controls: inputs, selects, textareas, radios, checkboxes, ranges, toggle switches, labels, icons, sizes, and selectable card/field layouts.

- **Kind:** css
- **Category:** inputs

## Reference inventories

- [CSS Variables (52)](https://next.0build.dev/docs/components/form/css-vars.md)
- [CSS Classes (35)](https://next.0build.dev/docs/components/form/css-classes.md)

## Notes

- These classes style native controls; the custom `z-select` dropdown and the `input-*` web components are separate components.
- Control sizes (`.z-form-xsmall` through `.z-form-large`) work by overriding the global `--z-interactive-*-multiplier` tokens, which recompute the input height and padding.
- Radio/checkbox marks, input radius and shadow, and the toggle-switch shadow are theme hooks (`--z-form-*-image`, `--z-form-input-radius`, `--z-form-input-shadow`, `--z-form-toggle-switch-shadow`) supplied outside this file.

## Guides

- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
