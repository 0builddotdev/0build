# Label (`.z-label`)

> Compact solid-filled pill label with seven color schemes.

- **Kind:** css
- **Category:** general

## Examples

### Usage

To create a label, just add the `.z-label` class to an inline element like `<a>` or `<span>` element.

```html
<span class="z-label">Default</span>
```

### Style modifiers

There are several style modifiers available. Just add one of the following classes to apply a different look.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <span class="z-label">Default</span>
  <span class="z-label z-label-danger">Danger</span>
  <span class="z-label z-label-warning">Warning</span>
  <span class="z-label z-label-success">Success</span>
  <span class="z-label z-label-info">Info</span>
</div>
```

### Customization

You can use CSS variables to customize this component in any way you prefer.

```html
<span
  class="z-label"
  style="
    --z-label-bg: var(--color-purple-500);
    --z-label-bg-o: 8%;
    --z-label-color: var(--color-purple-800);
    --z-label-border: var(--color-purple-500);
    --z-label-border-o: 32%;
    --z-label-shadow: var(--shadow-xs);
  "
>
  Custom
</span>
```

## Reference inventories

- [CSS Variables (7)](https://0build.dev/docs/components/label/css-vars.md)
- [CSS Classes (7)](https://0build.dev/docs/components/label/css-classes.md)

## Notes

- Labels are solid-filled; badges use faint tints for their semantic schemes.
- Hovering fades the label to 80% opacity with a short background transition.

## Guides

- [Introduction](https://0build.dev/docs/guides/introduction.md)
- [Theming](https://0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
- [Utilities](https://0build.dev/docs/guides/utilities.md)
- [Runtime](https://0build.dev/docs/guides/runtime.md)
- [Gradients](https://0build.dev/docs/guides/gradients.md)
- [Tailwind CSS](https://0build.dev/docs/guides/tailwind.md)
