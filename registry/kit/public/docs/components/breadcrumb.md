# Breadcrumb (`.z-breadcrumb`)

> Hierarchical navigation trail with automatic dividers and an emphasized current page.

- **Kind:** css
- **Category:** navigation

## Examples

### Basic Trail

Wrap each crumb in an `li` inside `.z-breadcrumb`. Dividers are inserted automatically before every crumb except the first; the last crumb is emphasized.

```html
<nav aria-label="Breadcrumb">
  <ul class="z-breadcrumb">
    <li><a href="#home">Home</a></li>
    <li><a href="#docs">Docs</a></li>
    <li><span aria-current="page">Components</span></li>
  </ul>
</nav>
```

> **Tip:** Render the current page as a `span` (or an anchor without `href`) and mark it with `aria-current="page"`.

### Custom Divider & Disabled Crumb

Set `--z-breadcrumb-divider` to any quoted character and adjust its spacing with the margin variables. Add `z-disabled` to a crumb's `li` to mute it and block pointer events.

```html
<nav aria-label="Breadcrumb">
  <ul
    class="z-breadcrumb"
    style="--z-breadcrumb-divider: '›'; --z-breadcrumb-divider-margin-start: 0.75rem"
  >
    <li><a href="#account">Account</a></li>
    <li class="z-disabled"><a href="#billing">Billing</a></li>
    <li><span aria-current="page">Invoices</span></li>
  </ul>
</nav>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-breadcrumb-disabled-opacity` | `0.5` | `.z-breadcrumb > .z-disabled > *` | `opacity` | Opacity of crumbs inside a `z-disabled` item. |
| `--z-breadcrumb-divider` | `'/'` | `.z-breadcrumb > :nth-child(n + 2):not(.z-first-column)::before` | `content` | Divider character inserted before every crumb except the first. |
| `--z-breadcrumb-divider-margin-end` | `0.75rem` | `.z-breadcrumb > :nth-child(n + 2):not(.z-first-column)::before` | `margin-inline` | Space after the divider character. |
| `--z-breadcrumb-divider-margin-start` | `0.5rem` | `.z-breadcrumb > :nth-child(n + 2):not(.z-first-column)::before` | `margin-inline` | Space before the divider character. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-breadcrumb` | `root` | `.z-breadcrumb` | Navigation trail; wrap each crumb in a list item. |

## Notes

- Structure: `.z-breadcrumb > li > a` or `span`; the last crumb is emphasized automatically.
- Render the current page as a `span` or an anchor without `href`.
- Add `z-disabled` to a crumb's `li` to mute it and block pointer events.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
