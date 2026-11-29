# Progress (`.z-progress`)

> Styled native progress bar with an animated value track.

- **Kind:** css
- **Category:** feedback

## Examples

### Determinate & Indeterminate

Add `z-progress` to a native `<progress>` element. Set `value` and `max` for determinate progress; omit `value` for an indeterminate bar. The value bar animates when the value changes.

```html
<progress class="z-progress" value="40" max="100">40%</progress>
<progress class="z-progress" value="75" max="100">75%</progress>
<progress class="z-progress">Loading…</progress>
```

> **Tip:** Recolor with `--z-progress-track-color` and `--z-progress-value-color`; resize with `--z-progress-height`.

## Reference inventories

- [CSS Variables (8)](https://0build.dev/docs/components/progress/css-vars.md)
- [CSS Classes (1)](https://0build.dev/docs/components/progress/css-classes.md)

## Notes

- Keep the native semantics: set `value` and `max`, and provide fallback text inside the element.
- Omit `value` for an indeterminate progress bar.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
