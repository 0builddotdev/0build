# Tag (`.z-tag`)

> Compact label chips with status color variants, used standalone or inside the tag input.

- **Kind:** css
- **Category:** content

## Examples

### Usage

Add `.z-tag` to a `<span>` or `<a>` element to render a compact tag chip.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <span class="z-tag">Default</span>
  <span class="z-tag z-tag-secondary">Secondary</span>
</div>
```

### Style modifiers

Combine `.z-tag` with a semantic color modifier to distinguish categories or status states.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <span class="z-tag z-tag-primary">Primary</span>
  <span class="z-tag z-tag-secondary">Secondary</span>
  <span class="z-tag z-tag-muted">Muted</span>
  <span class="z-tag z-tag-info">Info</span>
  <span class="z-tag z-tag-success">Success</span>
  <span class="z-tag z-tag-warning">Warning</span>
  <span class="z-tag z-tag-danger">Danger</span>
</div>
```

## Reference inventories

- [CSS Variables (12)](https://next.0build.dev/docs/components/tag/css-vars.md)
- [CSS Classes (8)](https://next.0build.dev/docs/components/tag/css-classes.md)

## Notes

- Tag is a CSS layer; `z-input-tag` renders its chips with `.z-tag z-tag-secondary` by default.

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

## Related

- [Tag Input](https://next.0build.dev/docs/components/input-tag.md)
- [Badge](https://next.0build.dev/docs/components/badge.md)
