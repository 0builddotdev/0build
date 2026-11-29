# Label (`.z-label`)

> Compact solid-filled pill label with seven color schemes.

- **Kind:** css
- **Category:** general

## Examples

### Solid Labels

Add `z-label` to an inline element for a solid-filled pill. `z-label-primary` and `z-label-secondary` use the brand palettes.

```html
<span class="z-label">Default</span>
<span class="z-label z-label-primary">Primary</span>
<span class="z-label z-label-secondary">Secondary</span>
```

### Semantic Schemes

Semantic schemes fill the label with the scheme color and switch text to white: `z-label-danger`, `z-label-warning`, `z-label-info`, `z-label-success`. `z-label-destructive` draws from the separate destructive palette tokens.

```html
<span class="z-label z-label-danger">Failed</span>
<span class="z-label z-label-warning">Pending</span>
<span class="z-label z-label-info">Beta</span>
<span class="z-label z-label-success">Active</span>
<span class="z-label z-label-destructive">Delete</span>
```

> **Note:** For faint-tinted pills use the badge component instead.

## Reference inventories

- [CSS Variables (7)](https://0build.dev/docs/components/label/css-vars.md)
- [CSS Classes (8)](https://0build.dev/docs/components/label/css-classes.md)

## Notes

- Labels are solid-filled; badges use faint tints for their semantic schemes.
- Hovering fades the label to 80% opacity with a short background transition.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
