# Leader (`.z-leader`)

> Dot-leader fill between a label and a value, as in tables of contents.

- **Kind:** css
- **Category:** content

## Examples

### Dot Leader

A flex row: label, `.z-leader-fill`, value. `.z-leader-hide` removes the fill when space is tight.

```html
<div class="z-leader">
  <span>Introduction</span>
  <span class="z-leader-fill"></span>
  <span>1</span>
</div>
<div class="z-leader">
  <span>Installation</span>
  <span class="z-leader-fill"></span>
  <span>4</span>
</div>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-leader-spacing` | `1rem` | `.z-leader-fill::after` | `margin-inline-start` | Inline-start margin separating the fill from the label. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-leader` | `root` | `.z-leader` | Root class of the leader row. |
| `.z-leader-fill` | `modifier` | `.z-leader` | The dotted fill element stretching between label and value. |
| `.z-leader-hide` | `modifier` | `.z-leader` | Hides the leader fill (e.g. on small screens). |

## Notes

- Leader is a CSS layer: a flex row with a label, `.z-leader-fill`, and a value.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [List](https://0build.dev/docs/components/list.md)
