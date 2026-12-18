# Dot Nav (`.z-dotnav`)

> Dot-style indicator navigation for slideshows and lightboxes, horizontal or vertical.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

To create a navigation with dots, use the following classes. This component is built with Flexbox.

```html
<ul class="z-dotnav">
  <li class="z-active"><a>Item 1</a></li>
  <li><a>Item 2</a></li>
  <li><a>Item 3</a></li>
  <li><a>Item 4</a></li>
  <li><a>Item 5</a></li>
</ul>
```

### Vertical alignment

The dotnav can also be displayed vertically. Just add the `.z-dotnav-vertical` modifier.

```html
<ul class="z-dotnav z-dotnav-vertical">
  <li class="z-active"><a>Item 1</a></li>
  <li><a>Item 2</a></li>
  <li><a>Item 3</a></li>
  <li><a>Item 4</a></li>
  <li><a>Item 5</a></li>
</ul>
```

## Reference inventories

- [CSS Variables (10)](https://0build.dev/docs/components/dotnav/css-vars.md)
- [CSS Classes (2)](https://0build.dev/docs/components/dotnav/css-classes.md)

## Notes

- Dotnav is a CSS layer; carousels generate and manage the items (see `data-auto-nav-item`).

## Guides

- [Introduction](https://0build.dev/docs/guides/introduction.md)
- [Theming](https://0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
- [Utilities](https://0build.dev/docs/guides/utilities.md)
- [Runtime](https://0build.dev/docs/guides/runtime.md)
- [Gradients](https://0build.dev/docs/guides/gradients.md)
- [Tailwind CSS](https://0build.dev/docs/guides/tailwind.md)

## Related

- [Slider](https://0build.dev/docs/components/slider.md)
- [Slideshow](https://0build.dev/docs/components/slideshow.md)
- [Lightbox](https://0build.dev/docs/components/lightbox.md)
- [Thumb Nav](https://0build.dev/docs/components/thumbnav.md)
