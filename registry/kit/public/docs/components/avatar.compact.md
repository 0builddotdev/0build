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

## Reference inventories

- [CSS Variables (8)](https://0build.dev/docs/components/avatar/css-vars.md)
- [CSS Classes (18)](https://0build.dev/docs/components/avatar/css-classes.md)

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
