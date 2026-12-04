# Breadcrumb (`.z-breadcrumb`)

> Hierarchical navigation trail with automatic dividers and an emphasized current page.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

The Breadcrumb component consists of links, which are aligned side by side and separated by a divider. Add the `.z-breadcrumb` class to a `<ul>` element to define the component.

```html
<nav aria-label="Breadcrumb">
  <ul class="z-breadcrumb">
    <li><a href="#">Home</a></li>
    <li><a href="#">Linked Category</a></li>
    <li class="z-disabled"><a>Disabled Category</a></li>
    <li>
      <span aria-current="page">0build</span>
    </li>
  </ul>
</nav>
```

## Reference inventories

- [CSS Variables (4)](https://next.0build.dev/docs/components/breadcrumb/css-vars.md)
- [CSS Classes (1)](https://next.0build.dev/docs/components/breadcrumb/css-classes.md)

## Notes

- Structure: `.z-breadcrumb > li > a` or `span`; the last crumb is emphasized automatically.
- Render the current page as a `span` or an anchor without `href`.
- Add `z-disabled` to a crumb's `li` to mute it and block pointer events.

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
