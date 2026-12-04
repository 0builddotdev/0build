# Divider (`.z-divider`)

> Horizontal rules and small or vertical dividers for separating content.

- **Kind:** css
- **Category:** layout

## Examples

### Usage

Add `.z-hr` to an `<hr>` element to create a full-width horizontal rule between sections.

```html
<p>First section of content above the divider.</p>

<hr class="z-hr" />

<p>Second section of content separated by a horizontal rule.</p>
```

### Small divider

Add `.z-divider-small` to draw a short centered horizontal divider (`100px` wide by default).

```html
<hr class="z-divider-small" />
```

### Vertical divider

Add `.z-divider-vertical` to draw a vertical divider (`100px` tall by default).

```html
<hr class="z-divider-vertical" />
```

## Reference inventories

- [CSS Variables (8)](https://next.0build.dev/docs/components/divider/css-vars.md)
- [CSS Classes (4)](https://next.0build.dev/docs/components/divider/css-classes.md)

## Notes

- Use `hr.z-hr` for a full-width horizontal rule; any element with a `z-divider-*` class gets the 1px border reset.
- The small divider draws its line with an `::after` pseudo-element.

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
