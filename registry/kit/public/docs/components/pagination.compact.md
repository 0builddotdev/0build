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

## Reference inventories

- [CSS Variables (22)](https://next.0build.dev/docs/components/pagination/css-vars.md)
- [CSS Classes (13)](https://next.0build.dev/docs/components/pagination/css-classes.md)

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
