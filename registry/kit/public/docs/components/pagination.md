# Pagination (`.z-pagination`)

> Page navigation list with size and color variants, active/disabled states, and icon-friendly items.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

The Pagination component consists of button-like styled links, that are aligned side by side in a horizontal list.

```html
<nav>
  <ul class="z-pagination z-pagination-default">
    <li>
      <a href="#">
        <span class="mr display-inline-flex" style="--mr: 2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></span>
        Previous
      </a>
    </li>
    <li>
      <a href="#">Next <span class="ml display-inline-flex" style="--ml: 2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></span></a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-default">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>
```

### Style modifiers

Add a color modifier class such as `.z-pagination-primary`, `.z-pagination-secondary`, `.z-pagination-danger`, `.z-pagination-info`, `.z-pagination-success`, `.z-pagination-warning`, or `.z-pagination-ghost`.

```html
<nav aria-label="Pagination">
  <ul class="z-pagination z-pagination-default">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-primary">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-secondary">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-danger">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-info">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-success">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-warning">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav class="mt" style="--mt: 4" aria-label="Pagination">
  <ul class="z-pagination z-pagination-ghost">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>
```

### Size modifiers

Add a size modifier class such as `.z-pagination-xsmall`, `.z-pagination-small`, `.z-pagination-medium`, or `.z-pagination-large`.

```html
<nav aria-label="Pagination">
  <ul class="z-pagination z-pagination-xsmall z-pagination-default">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav aria-label="Pagination">
  <ul
    class="z-pagination z-pagination-small z-pagination-default mt"
    style="--mt: 4"
  >
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav aria-label="Pagination">
  <ul
    class="z-pagination z-pagination-medium z-pagination-default mt"
    style="--mt: 4"
  >
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav aria-label="Pagination">
  <ul
    class="z-pagination z-pagination-large z-pagination-default mt"
    style="--mt: 4"
  >
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>
```

### Alignment

The Pagination component utilizes flexbox, so navigations can easily be aligned with Flex utility classes.

```html
<nav aria-label="Pagination">
  <ul class="z-pagination z-pagination-default justify-center">
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </a>
    </li>
    <li><a href="#">1</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">6</a></li>
    <li class="z-active"><span aria-current="page">7</span></li>
    <li><a href="#">8</a></li>
    <li class="z-disabled"><span>...</span></li>
    <li><a href="#">20</a></li>
    <li>
      <a href="#">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </a>
    </li>
  </ul>
</nav>

<nav>
  <ul
    class="z-pagination z-pagination-default mt justify-around"
    style="--mt: 4"
  >
    <li>
      <a href="#">
        <span class="mr display-inline-flex" style="--mr: 2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></span>
        Previous
      </a>
    </li>
    <li>
      <a href="#">Next <span class="ml display-inline-flex" style="--ml: 2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></span></a>
    </li>
  </ul>
</nav>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-pagination-gap` | `calc(var(--z-global-font-size) * 0.25)` | `.z-pagination` | `gap` | Gap between pagination items. |
| `--z-pagination-item-bg` | `var(--z-bg)` | `.z-pagination-default > * > *` | `background-color` | Item background base color, mixed with transparency using `--z-pagination-item-bg-o`. |
| `--z-pagination-item-bg-o` | `100%` | `.z-pagination-default > * > *` | `background-color` | Item background opacity percentage used in the mix. |
| `--z-pagination-item-border-color` | `var(--z-border)` | `.z-pagination-default > * > *` | `border-color` | Item border base color, mixed with transparency using `--z-pagination-item-border-color-o`. |
| `--z-pagination-item-border-color-o` | `var(--z-border-o)` | `.z-pagination-default > * > *` | `border-color` | Item border opacity percentage used in the mix. |
| `--z-pagination-item-color` | `var(--z-bg-f)` | `.z-pagination-default > * > *` | `color` | Item text base color, mixed with transparency using `--z-pagination-item-color-o`. |
| `--z-pagination-item-color-o` | `100%` | `.z-pagination-default > * > *` | `color` | Item text opacity percentage used in the mix. |
| `--z-pagination-item-font-size` | `var(--z-global-font-size)` | `.z-pagination` | `font-size` | Font size of pagination items. |
| `--z-pagination-item-font-weight` | `500` | `.z-pagination` | `font-weight` | Font weight of pagination items. |
| `--z-pagination-item-gap` | `calc(var(--z-global-font-size) * 0.5)` | `.z-pagination` | `gap` | Gap inside an item (icon + text). |
| `--z-pagination-item-height` | `calc( var(--z-global-font-size) * var(--z-interactive-height-multiplier) )` | `.z-pagination` | `height` | Height of pagination items. |
| `--z-pagination-item-hover-bg` | `var(--z-accent)` | `.z-pagination-default > * > *` | `background-color` | Hover background base color, mixed with transparency using `--z-pagination-item-hover-bg-o`. |
| `--z-pagination-item-hover-bg-o` | `4%` | `.z-pagination-default > * > *` | `background-color` | Hover background opacity percentage used in the mix. |
| `--z-pagination-item-hover-color` | `var(--z-accent-f)` | `.z-pagination-default > * > *` | `color` | Hover text base color, mixed with transparency using `--z-pagination-item-hover-color-o`. |
| `--z-pagination-item-hover-color-o` | `100%` | `.z-pagination-default > * > *` | `color` | Hover text opacity percentage used in the mix. |
| `--z-pagination-item-icon-size` | `calc(var(--z-global-font-size) * 1)` | `.z-pagination` | `height`, `width` | Size of icons inside items. |
| `--z-pagination-item-line-height` | `var(--z-global-line-height)` | `.z-pagination` | `line-height` | Line height of pagination items. |
| `--z-pagination-item-padding` | `var(--z-pagination-item-padding-block) var(--z-pagination-item-padding-inline)` | `.z-pagination` | `padding` | Padding of pagination items. |
| `--z-pagination-item-padding-block` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-block-multiplier) )` | `.z-pagination` | `padding` | Block padding of pagination items. |
| `--z-pagination-item-padding-inline` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-inline-multiplier) )` | `.z-pagination` | `padding` | Inline padding of pagination items. |
| `--z-pagination-item-radius` | `var(--z-global-radius)` | `.z-pagination` | `border-radius` | Corner radius of pagination items. |
| `--z-pagination-item-shadow` | `var(--z-global-shadow-small)` | `.z-pagination` | `box-shadow` | Box shadow of pagination items. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-pagination` | `root` | `.z-pagination` | Root class of the pagination list. |
| `.z-pagination-danger` | `element` | `.z-pagination` | Danger color variant. |
| `.z-pagination-default` | `element` | `.z-pagination` | Default color variant. |
| `.z-pagination-ghost` | `element` | `.z-pagination` | Ghost (transparent) variant. |
| `.z-pagination-info` | `element` | `.z-pagination` | Info color variant. |
| `.z-pagination-large` | `modifier` | `.z-pagination` | Large item size. |
| `.z-pagination-medium` | `modifier` | `.z-pagination` | Medium item size. |
| `.z-pagination-primary` | `element` | `.z-pagination` | Primary color variant. |
| `.z-pagination-secondary` | `element` | `.z-pagination` | Secondary color variant. |
| `.z-pagination-small` | `modifier` | `.z-pagination` | Small item size. |
| `.z-pagination-success` | `element` | `.z-pagination` | Success color variant. |
| `.z-pagination-warning` | `element` | `.z-pagination` | Warning color variant. |
| `.z-pagination-xsmall` | `modifier` | `.z-pagination` | Extra-small item size. |

## Accessibility

> Wrap in a `nav` with `aria-label="Pagination"`; mark the current page with `aria-current="page"` and the active class, and disabled steps with `aria-disabled`.

## Notes

- Pagination is a CSS layer: a `ul` of links/buttons; the active item gets `.z-active`, unavailable steps `.z-disabled`.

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

## Related

- [Nav](https://next.0build.dev/docs/components/nav.md)
- [Button](https://next.0build.dev/docs/components/button.md)
