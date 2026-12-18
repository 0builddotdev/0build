# Badge (`.z-badge`)

> Small pill for counts and short statuses with four semantic color schemes.

- **Kind:** css
- **Category:** general

## Examples

### Usage

To create a badge, just add the `.z-badge` class to an inline element like `<a>` or `<span>` element.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <span class="z-badge">1</span>
  <span class="z-badge">100</span>
</div>
```

### Style modifiers

There are several style modifiers available. Just add one of the following classes to apply a different look.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <span class="z-badge">1</span>
  <span class="z-badge z-badge-danger">8</span>
  <span class="z-badge z-badge-warning">15</span>
  <span class="z-badge z-badge-success">26</span>
  <span class="z-badge z-badge-info">37</span>
</div>
```

### Customization

You can use CSS variables to customize this component in any way you prefer.

```html
<span
  class="z-badge"
  style="
    --z-badge-bg: var(--color-purple-500);
    --z-badge-bg-o: 8%;
    --z-badge-color: var(--color-purple-800);
    --z-badge-border: var(--color-purple-500);
    --z-badge-border-o: 32%;
    --z-badge-shadow: var(--shadow-xs);
  "
>
  99+
</span>
```

## Reference inventories

- [CSS Variables (9)](https://0build.dev/docs/components/badge/css-vars.md)
- [CSS Classes (5)](https://0build.dev/docs/components/badge/css-classes.md)

## Notes

- Hovering fades the badge to 80% opacity with a short background transition.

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
