# Badge (`.z-badge`)

> Small pill for counts and short statuses with four semantic color schemes.

- **Kind:** css
- **Category:** general

## Examples

### Counts & Statuses

Add `z-badge` to an inline element. Badges size themselves to their content with a minimum width, so single digits stay circular.

```html
<span class="z-badge">4</span>
<span class="z-badge">12</span>
<span class="z-badge">99+</span>
<span class="z-badge">New</span>
```

### Semantic Schemes

Semantic schemes tint the background and border while keeping the text in the scheme color: `z-badge-danger`, `z-badge-warning`, `z-badge-info`, `z-badge-success`.

```html
<span class="z-badge z-badge-danger">Failed</span>
<span class="z-badge z-badge-warning">Pending</span>
<span class="z-badge z-badge-info">Beta</span>
<span class="z-badge z-badge-success">Active</span>
```

> **Note:** For solid-filled pills use the label component instead.

## Reference inventories

- [CSS Variables (7)](https://0build.dev/docs/components/badge/css-vars.md)
- [CSS Classes (5)](https://0build.dev/docs/components/badge/css-classes.md)

## Notes

- Hovering fades the badge to 80% opacity with a short background transition.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
