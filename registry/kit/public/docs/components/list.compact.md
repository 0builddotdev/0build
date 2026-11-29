# List (`.z-list`)

> List spacing and markers: style types, marker colors, divider and striped variants.

- **Kind:** css
- **Category:** general

## Examples

### Spacing & Nesting

Add `z-list` to a `ul` or `ol`. Items get consistent top margins, nested lists indent, and the last child of each item loses its bottom margin.

```html
<ul class="z-list">
  <li>First item</li>
  <li>
    Second item
    <ul>
      <li>Nested item</li>
      <li>Another nested item</li>
    </ul>
  </li>
  <li>Third item</li>
</ul>
```

### Marker Styles & Colors

Pick a marker style (`z-list-disc`, `-circle`, `-square`, `-decimal`, `-hyphen`) and optionally a marker color (`z-list-muted`, `-primary`, `-secondary`). Colors style the `::marker` pseudo-element.

```html
<ul class="z-list z-list-disc z-list-primary">
  <li>Primary disc marker</li>
  <li>Another item</li>
</ul>
<ul class="z-list z-list-square z-list-muted">
  <li>Muted square marker</li>
  <li>Another item</li>
</ul>
<ol class="z-list z-list-decimal z-list-secondary">
  <li>Secondary decimal marker</li>
  <li>Another item</li>
</ol>
<ul class="z-list z-list-hyphen">
  <li>Hyphen marker</li>
  <li>Another item</li>
</ul>
```

### Divider & Striped

`z-list-divider` adds a top border and spacing between items; `z-list-striped` pads items and tints odd rows. Both are tunable through their `--z-list-divider-*` and `--z-list-striped-*` variables.

```html
<ul class="z-list z-list-divider">
  <li>Separated item one</li>
  <li>Separated item two</li>
  <li>Separated item three</li>
</ul>
<ul class="z-list z-list-striped">
  <li>Striped item one</li>
  <li>Striped item two</li>
  <li>Striped item three</li>
</ul>
```

## Reference inventories

- [CSS Variables (19)](https://0build.dev/docs/components/list/css-vars.md)
- [CSS Classes (11)](https://0build.dev/docs/components/list/css-classes.md)

## Notes

- Marker color variants style the `::marker` pseudo-element; combine them with a style type such as `z-list-disc`.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
