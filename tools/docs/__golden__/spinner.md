# Spinner (`.z-spinner`)

> Animated loading indicator drawn with pure CSS.

- **Kind:** css
- **Category:** feedback

## Examples

### Loading Spinner

An empty element with `.z-spinner` animates a loading ring. Pair it with visually hidden status text so screen readers announce the loading state.

```html
<div class="display-flex gap-2">
  <span class="z-spinner" role="status" aria-label="Loading"></span>
  <span>Loading…</span>
</div>
```

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-spinner` | `root` | `.z-spinner` | Root class of the spinner element. |

## Accessibility

> Pair the spinner with a visually hidden status text or `aria-label` so loading is announced; the animation respects reduced-motion preferences.

## Notes

- Spinner is a CSS layer: an empty element (e.g. `div` or `span`) with `.z-spinner`; size it via font-size or width/height.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Placeholder](https://0build.dev/docs/components/placeholder.md)
- [Chart](https://0build.dev/docs/components/chart.md)
