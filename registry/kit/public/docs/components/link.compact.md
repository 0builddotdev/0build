# Link (`.z-link`)

> Link styles: underlined, muted, hover-only underline, reset, and parent toggle.

- **Kind:** css
- **Category:** general

## Examples

### Link Styles

`z-link` underlines; `z-link-muted` softens the color; `z-link-text` underlines only on hover; `z-link-reset` strips link styling. Wrap a group in `z-link-toggle` so hovering the parent reveals the child links.

```html
<p><a href="#docs" class="z-link">Underlined link</a></p>
<p><a href="#docs" class="z-link-muted">Muted link</a></p>
<p><a href="#docs" class="z-link-text">Hover to underline</a></p>
<p><a href="#docs" class="z-link-reset">Reset link</a></p>
<p class="z-link-toggle">
  <a href="#docs" class="z-link-text">Toggle parent</a>
  <span> · </span>
  <a href="#docs" class="z-link-muted">muted child</a>
</p>
```

## Reference inventories

- [CSS Variables (5)](https://0build.dev/docs/components/link/css-vars.md)
- [CSS Classes (5)](https://0build.dev/docs/components/link/css-classes.md)

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
