# Divider (`.z-divider`)

> Horizontal rules and small or vertical dividers for separating content.

- **Kind:** css
- **Category:** layout

## Examples

### Usage

Add `.z-hr` to an `<hr>` element to create a full-width horizontal rule between sections.

```html
<p>First section of content above the divider.</p>

<hr class="z-hr mt mb" style="--mt: 4; --mb: 4" />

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

- [CSS Variables (8)](https://0build.dev/docs/components/divider/css-vars.md)
- [CSS Classes (4)](https://0build.dev/docs/components/divider/css-classes.md)

## Notes

- Use `hr.z-hr` for a full-width horizontal rule; any element with a `z-divider-*` class gets the 1px border reset.
- The small divider draws its line with an `::after` pseudo-element.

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
