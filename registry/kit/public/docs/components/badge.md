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

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-badge-bg` | `var(--z-bg)` | `.z-badge` | `background-color` | Background color of the badge. |
| `--z-badge-bg-o` | `100%` | `.z-badge` | `background-color` | Opacity applied to the background color. |
| `--z-badge-border` | `var(--z-border)` | `.z-badge` | `border-color` | Border color. |
| `--z-badge-border-o` | `var(--z-border-o)` | `.z-badge` | `border-color` | Opacity applied to the border color. |
| `--z-badge-color` | `var(--z-bg-f)` | `.z-badge` | `color` | Text color. |
| `--z-badge-color-o` | `100%` | `.z-badge` | `color` | Opacity applied to the text color. |
| `--z-badge-height` | `1.25rem` | `.z-badge` | `height`, `min-width` | Height (and minimum width) of the badge. |
| `--z-badge-padding` | `0 0.375rem` | `.z-badge` | `padding` | Inner padding of the badge. |
| `--z-badge-shadow` | `var(--z-global-shadow)` | `.z-badge` | `box-shadow` | Box shadow; falls back to the global shadow. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-badge` | `root` | `.z-badge` | Inline pill for counts and short statuses. |
| `.z-badge-danger` | `modifier` | `.z-badge` | Danger color scheme with a faint tinted background. |
| `.z-badge-info` | `modifier` | `.z-badge` | Info color scheme with a faint tinted background. |
| `.z-badge-success` | `modifier` | `.z-badge` | Success color scheme with a faint tinted background. |
| `.z-badge-warning` | `modifier` | `.z-badge` | Warning color scheme with a faint tinted background. |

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
