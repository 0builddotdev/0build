# Progress (`.z-progress`)

> Styled native progress bar with an animated value track.

- **Kind:** css
- **Category:** feedback

## Examples

### Usage

To apply this component, add the `.z-progress` class to a `<progress>` element.

```html
<progress
  id="js-progressbar"
  class="z-progress"
  value="10"
  max="100"
></progress>

<script>
  const bar = document.getElementById('js-progressbar');
  const animate = setInterval(() => {
    if (!bar) {
      clearInterval(animate);
      return;
    }
    bar.value += 10;
    if (bar.value >= bar.max) {
      clearInterval(animate);
    }
  }, 1000);
</script>
```

## Reference inventories

- [CSS Variables (8)](https://next.0build.dev/docs/components/progress/css-vars.md)
- [CSS Classes (1)](https://next.0build.dev/docs/components/progress/css-classes.md)

## Notes

- Keep the native semantics: set `value` and `max`, and provide fallback text inside the element.
- Omit `value` for an indeterminate progress bar.

## Guides

- [Introduction](https://next.0build.dev/docs/guides/introduction.md)
- [Theming](https://next.0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
- [Gradients](https://next.0build.dev/docs/guides/gradients.md)
