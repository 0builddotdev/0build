# Card (`.z-card`)

> Content container with header, body, and footer regions and seven color schemes.

- **Kind:** css
- **Category:** layout

## Examples

### Header, Body & Footer

Compose `.z-card` from `.z-card-header`, `.z-card-body`, and `.z-card-footer`. Use `.z-card-title` for the heading. Adjacent regions collapse their shared padding automatically.

```html
<div class="z-card">
  <div class="z-card-header">
    <h3 class="z-card-title">Project update</h3>
  </div>
  <div class="z-card-body">
    <p>The rollout reached all pilot components this week.</p>
  </div>
  <div class="z-card-footer">
    <button type="button" class="z-button z-button-primary z-button-small">Read more</button>
  </div>
</div>
```

### Color Schemes

Scheme modifiers recolor the surface, border, and text: `z-card-primary`, `z-card-secondary`, `z-card-danger`, `z-card-success`, `z-card-warning`, `z-card-info`, `z-card-muted`.

```html
<div class="z-card z-card-primary">
  <div class="z-card-body">Primary surface</div>
</div>
<div class="z-card z-card-secondary">
  <div class="z-card-body">Secondary surface</div>
</div>
<div class="z-card z-card-muted">
  <div class="z-card-body">Muted surface</div>
</div>
```

## Reference inventories

- [CSS Variables (16)](https://0build.dev/docs/components/card/css-vars.md)
- [CSS Classes (12)](https://0build.dev/docs/components/card/css-classes.md)

## Notes

- The last child of each region loses its bottom margin so regions sit flush.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
