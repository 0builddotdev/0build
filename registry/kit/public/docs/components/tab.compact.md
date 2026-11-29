# Tab (`.z-tab`)

> Underline and pill tablist styles with horizontal, bottom, and left/right layouts, plus a sliding active indicator driven by the Switcher controller.

- **Kind:** css
- **Category:** navigation

## Reference inventories

- [CSS Variables (25)](https://0build.dev/docs/components/tab/css-vars.md)
- [CSS Classes (5)](https://0build.dev/docs/components/tab/css-classes.md)

## Notes

- This component is styling only: switching behavior, keyboard navigation, and the sliding indicator come from the Switcher controller (`z-switcher`).
- The `--z-tab-indicator-x/y/w/h` variables and the `data-indicator-ready` / `data-indicator-animate` attributes are written by the switcher at runtime; theme them rather than setting them by hand.
- Without the switcher, mark the active item `.z-active` yourself; the static underline or pill still renders.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Switcher](https://0build.dev/docs/components/switcher.md)
