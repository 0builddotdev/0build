# List (`.z-list`)

> List spacing and markers: style types, marker colors, divider and striped variants.

- **Kind:** css
- **Category:** general

## Examples

### Usage

To apply this component, add the `.z-list` class to an unordered or ordered list. The list will now display without any spacing or list-style.

```html
<ul class="z-list">
  <li>List item 1</li>
  <li>List item 2</li>
  <li>List item 3</li>
</ul>
```

### Style type modifiers

Add one of the following classes to set the marker of a list item.

```html
<div
  class="display-grid grid-cols gap sm:grid-cols md:grid-cols"
  style="--grid-cols: 2; --gap: 4; --sm-grid-cols: 3; --md-grid-cols: 5"
>
  <div>
    <h4 class="z-h4">Disc</h4>
    <ul class="z-list z-list-disc mt" style="--mt: 4">
      <li>List item 1</li>
      <li>List item 2</li>
      <li>List item 3</li>
    </ul>
  </div>

  <div>
    <h4 class="z-h4">Circle</h4>
    <ul class="z-list z-list-circle mt" style="--mt: 4">
      <li>List item 1</li>
      <li>List item 2</li>
      <li>List item 3</li>
    </ul>
  </div>

  <div>
    <h4 class="z-h4">Square</h4>
    <ul class="z-list z-list-square mt" style="--mt: 4">
      <li>List item 1</li>
      <li>List item 2</li>
      <li>List item 3</li>
    </ul>
  </div>

  <div>
    <h4 class="z-h4">Decimal</h4>
    <ul class="z-list z-list-decimal mt" style="--mt: 4">
      <li>List item 1</li>
      <li>List item 2</li>
      <li>List item 3</li>
    </ul>
  </div>

  <div>
    <h4 class="z-h4">Hyphen</h4>
    <ul class="z-list z-list-hyphen mt" style="--mt: 4">
      <li>List item 1</li>
      <li>List item 2</li>
      <li>List item 3</li>
    </ul>
  </div>
</div>
```

### Divider modifier

Add the `.z-list-divider` class to separate list items with lines.

```html
<ul class="z-list z-list-divider">
  <li>List item 1</li>
  <li>List item 2</li>
  <li>List item 3</li>
</ul>
```

### Striped modifier

Add zebra-striping to a list using the `.z-list-striped` class.

```html
<ul class="z-list z-list-striped">
  <li>List item 1</li>
  <li>List item 2</li>
  <li>List item 3</li>
</ul>
```

## Reference inventories

- [CSS Variables (19)](https://next.0build.dev/docs/components/list/css-vars.md)
- [CSS Classes (11)](https://next.0build.dev/docs/components/list/css-classes.md)

## Notes

- Marker color variants style the `::marker` pseudo-element; combine them with a style type such as `z-list-disc`.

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
