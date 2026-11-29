# Divider (`.z-divider`)

> Horizontal rules and small or vertical dividers for separating content.

- **Kind:** css
- **Category:** layout

## Examples

### Horizontal, Small & Vertical

Use `hr.z-hr` for a full-width rule, `.z-divider-small` for a short centered line, and `.z-divider-vertical` for a vertical separator.

```html
<p>Above the rule</p>
<hr class="z-hr" />
<p>Below the rule</p>
<div class="z-divider-small"></div>
<div class="z-divider-vertical"></div>
```

### Custom Size & Color

Set `--z-divider-small-width`, `--z-divider-vertical-height`, and the border-color variables inline or in a stylesheet.

```html
<div
  class="z-divider-small"
  style="--z-divider-small-width: 6rem; --z-divider-small-border-color: var(--z-primary)"
></div>
<div
  class="z-divider-vertical"
  style="--z-divider-vertical-height: 3rem; --z-divider-vertical-border-color: var(--z-danger)"
></div>
```

## Reference inventories

- [CSS Variables (8)](https://0build.dev/docs/components/divider/css-vars.md)
- [CSS Classes (3)](https://0build.dev/docs/components/divider/css-classes.md)

## Notes

- Use `hr.z-hr` for a full-width horizontal rule; any element with a `z-divider-*` class gets the 1px border reset.
- The small divider draws its line with an `::after` pseudo-element.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
