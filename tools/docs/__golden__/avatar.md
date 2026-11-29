# Avatar (`.z-avatar`)

> Image or initials avatar with rounded and bordered variants and a positionable status dot.

- **Kind:** css
- **Category:** general

## Examples

### Image & Initials

Put an `img` or a `.z-avatar-text` span inside `.z-avatar`. Add `z-avatar-rounded` for a circle and `z-avatar-bordered` for a border ring with inner padding.

```html
<span class="z-avatar">
  <img
    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%236366f1'/%3E%3Ccircle cx='50' cy='38' r='16' fill='%23e0e7ff'/%3E%3Cellipse cx='50' cy='78' rx='26' ry='18' fill='%23e0e7ff'/%3E%3C/svg%3E"
    alt="Ada Lovelace"
  />
</span>
<span class="z-avatar z-avatar-rounded">
  <span class="z-avatar-text">AL</span>
</span>
<span class="z-avatar z-avatar-rounded z-avatar-bordered">
  <span class="z-avatar-text">GH</span>
</span>
```

> **Note:** Images fill the container with `object-fit: cover`; size the avatar with `--z-avatar-size`.

### Status Dot

Combine one position class (`z-avatar-dot` defaults to bottom-right; also `-top`, `-top-right`, `-right`, `-bottom`, `-bottom-left`, `-left`, `-top-left`) with one color class (`-success`, `-danger`, `-warning`, `-info`, `-muted`).

```html
<span class="z-avatar z-avatar-rounded z-avatar-dot z-avatar-dot-success">
  <span class="z-avatar-text">ON</span>
</span>
<span class="z-avatar z-avatar-rounded z-avatar-dot-top-right z-avatar-dot-danger">
  <span class="z-avatar-text">AL</span>
</span>
<span class="z-avatar z-avatar-rounded z-avatar-dot-bottom-left z-avatar-dot-warning">
  <span class="z-avatar-text">GH</span>
</span>
<span class="z-avatar z-avatar-rounded z-avatar-dot-left z-avatar-dot-muted">
  <span class="z-avatar-text">AF</span>
</span>
```

> **Tip:** Tune the dot with `--z-avatar-dot-size` and `--z-avatar-dot-border`.

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-avatar-bg` | `var(--z-bg)` | `.z-avatar` | `background-color` | Background behind the image or initials. |
| `--z-avatar-border` | `var(--z-border)` | `.z-avatar` | `border-color` | Border color of the bordered variant. |
| `--z-avatar-border-o` | `4%` | `.z-avatar` | `border-color` | Opacity applied to the bordered variant's border color. |
| `--z-avatar-dot-bg` | `var(--z-danger)` | `.z-avatar-dot-danger::after` | `background-color` | Background color of the status dot; the color variants set it per scheme. |
| `--z-avatar-dot-border` | `var(--z-bg)` | `.z-avatar-dot::after, .z-avatar-dot-top::after, .z-avatar-dot-top-right::after, .z-avatar-dot-right::after, .z-avatar-dot-bottom::after, .z-avatar-dot-bottom-right::after, .z-avatar-dot-bottom-left::after, .z-avatar-dot-left::after, .z-avatar-dot-top-left::after` | `border-color` | Ring color around the status dot. |
| `--z-avatar-dot-size` | `0.875rem` | `.z-avatar-dot::after, .z-avatar-dot-top::after, .z-avatar-dot-top-right::after, .z-avatar-dot-right::after, .z-avatar-dot-bottom::after, .z-avatar-dot-bottom-right::after, .z-avatar-dot-bottom-left::after, .z-avatar-dot-left::after, .z-avatar-dot-top-left::after` | `height`, `width` | Width and height of the status dot. |
| `--z-avatar-radius` | `var(--z-global-radius)` | `.z-avatar` | `border-radius` | Corner radius of the avatar container. |
| `--z-avatar-size` | `2.5rem` | `.z-avatar` | `height`, `width` | Width and height of the avatar. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-avatar` | `root` | `.z-avatar` | Square avatar container for an image or initials. |
| `.z-avatar-bordered` | `modifier` | `.z-avatar` | Adds a border ring with inner padding around the avatar. |
| `.z-avatar-dot` | `modifier` | `.z-avatar` | Status dot at the bottom-right corner (the default position). |
| `.z-avatar-dot-bottom` | `modifier` | `.z-avatar` | Status dot centered on the bottom edge. |
| `.z-avatar-dot-bottom-left` | `modifier` | `.z-avatar` | Status dot at the bottom-left corner. |
| `.z-avatar-dot-bottom-right` | `modifier` | `.z-avatar` | Status dot at the bottom-right corner. |
| `.z-avatar-dot-danger` | `modifier` | `.z-avatar` | Danger-colored status dot. |
| `.z-avatar-dot-info` | `modifier` | `.z-avatar` | Info-colored status dot. |
| `.z-avatar-dot-left` | `modifier` | `.z-avatar` | Status dot centered on the left edge. |
| `.z-avatar-dot-muted` | `modifier` | `.z-avatar` | Muted-colored status dot. |
| `.z-avatar-dot-right` | `modifier` | `.z-avatar` | Status dot centered on the right edge. |
| `.z-avatar-dot-success` | `modifier` | `.z-avatar` | Success-colored status dot. |
| `.z-avatar-dot-top` | `modifier` | `.z-avatar` | Status dot centered on the top edge. |
| `.z-avatar-dot-top-left` | `modifier` | `.z-avatar` | Status dot at the top-left corner. |
| `.z-avatar-dot-top-right` | `modifier` | `.z-avatar` | Status dot at the top-right corner. |
| `.z-avatar-dot-warning` | `modifier` | `.z-avatar` | Warning-colored status dot. |
| `.z-avatar-rounded` | `modifier` | `.z-avatar` | Fully circular avatar and content. |
| `.z-avatar-text` | `element` | `.z-avatar` | Initials or text content filling the avatar. |

## Notes

- The status dot is a `::after` pseudo-element: combine one position class with one color class on the container.
- Images fill the container with `object-fit: cover`.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
