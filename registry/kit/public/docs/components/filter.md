# Filter (`<z-filter>`)

> Filters and sorts a list of items from declarative controls, with animated show/hide, grouped filters, and empty-state handling.

- **Kind:** controller
- **Category:** data
- **Inherits:** `Controller`, `Base`

## Examples

### Usage

The Filter component is often used together with a grid, but it is not bound to it — any layout can be filtered or sorted. Items fade and move with smooth transitions between filtering and sorting states. Wrap the controls and the layout in `<z-filter target="…">`; each control carries `data-filter-control` with the selector an item must match. The component comes unstyled, so Nav, Subnav or Tab can style the controls.

```html
<z-filter target=".js-filter">
  <ul class="z-subnav z-subnav-primary">
    <li data-filter-control=".tag-white"><a href="#">White</a></li>
    <li data-filter-control=".tag-blue"><a href="#">Blue</a></li>
    <li data-filter-control=".tag-black"><a href="#">Black</a></li>
  </ul>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols gap text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3; --gap: 4"
  >
    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>
  </ul>
</z-filter>
```

### Animations

By default, the filter uses a `slide` animation for the items between the different filtering states. To apply a different animation, set the `animation` attribute — `slide`, `fade` or `delayed-fade`.

```html
<z-filter target=".js-filter" animation="fade">
  <ul class="z-subnav z-subnav-primary">
    <li data-filter-control=".tag-white"><a href="#">White</a></li>
    <li data-filter-control=".tag-blue"><a href="#">Blue</a></li>
    <li data-filter-control=".tag-black"><a href="#">Black</a></li>
  </ul>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols gap text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3; --gap: 4"
  >
    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li class="tag-blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li class="tag-black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<z-filter animation="fade">
  <!-- ... -->
</z-filter>
```

### Active state

Add the `.z-active` class to a filter control, and the filter will be applied initially. Here the metadata lives in `data-color` attributes instead of classes.

```html
<z-filter target=".js-filter">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active" data-filter-control="[data-color='white']">
      <a href="#">White</a>
    </li>
    <li data-filter-control="[data-color='blue']"><a href="#">Blue</a></li>
    <li data-filter-control="[data-color='black']"><a href="#">Black</a></li>
  </ul>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols gap text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3; --gap: 4"
  >
    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="black">
      <div class="bg p color" style="--bg: #000; --p: 4; --color: #fff">
        Item
      </div>
    </li>

    <li data-color="black">
      <div class="bg p color" style="--bg: #000; --p: 4; --color: #fff">
        Item
      </div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="black">
      <div class="bg p color" style="--bg: #000; --p: 4; --color: #fff">
        Item
      </div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="black">
      <div class="bg p color" style="--bg: #000; --p: 4; --color: #fff">
        Item
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<li class="z-active" data-filter-control="[data-color='blue']">
  <!-- ... -->
</li>
```

### Reset filter

To reset the filter and target all items, use the `data-filter-control` attribute without any specified selector.

```html
<z-filter target=".js-filter">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active" data-filter-control><a href="#">All</a></li>
    <li data-filter-control="[data-color='white']"><a href="#">White</a></li>
    <li data-filter-control="[data-color='blue']"><a href="#">Blue</a></li>
    <li data-filter-control="[data-color='black']"><a href="#">Black</a></li>
  </ul>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols gap text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3; --gap: 4"
  >
    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li data-color="black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-color="blue">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-color="black">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<li data-filter-control>
  <!-- ... -->
</li>
```

### Metadata

Items can have different metadata for filtering. Define the HTML classes or `data` attributes and create the corresponding CSS selectors for the filter controls. This example uses `data` attributes for the filter instead of HTML classes, so an item can match several controls at once.

```html
<z-filter target=".js-filter">
  <ul class="z-subnav z-subnav-primary">
    <li data-filter-control="[data-tags*='white']"><a href="#">White</a></li>
    <li data-filter-control="[data-tags*='blue']"><a href="#">Blue</a></li>
    <li data-filter-control="[data-tags*='black']"><a href="#">Black</a></li>
    <li data-filter-control="[data-tags*='dark']">
      <a href="#">Dark Colors</a>
    </li>
  </ul>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols gap text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3; --gap: 4"
  >
    <li data-tags="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-tags="blue dark">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-tags="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-tags="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-tags="black dark">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li data-tags="black dark">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li data-tags="blue dark">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-tags="black dark">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>

    <li data-tags="blue dark">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-tags="white">
      <div class="p" style="--p: 4">Item</div>
    </li>

    <li data-tags="blue dark">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        Item
      </div>
    </li>

    <li data-tags="black dark">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        Item
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<z-filter target=".js-filter">
  <ul>
    <li data-filter-control="[data-tags*='blue']"><a href="#"></a></li>
  </ul>

  <ul class="js-filter">
    <li data-tags="blue dark"></li>
  </ul>
</z-filter>
```

### Multiple Filters

Define different types of metadata and add any number of controls to filter them. Without groups the filter controls are exclusive, meaning just one criterion is filtered at a time.

> **Warning:** The legacy demo laid the items out with the masonry grid engine (`data-z-grid`), which is retired in 0.8. The items keep their heights and render in the normal `display-grid` layout; filtering is unchanged.

```html
<z-filter target=".js-filter">
  <div
    class="display-flex gap-x [divide-x] border/o"
    style="--gap-x: 4; --divide-x: 1px; --border: var(--z-border); --border-o: var(--z-border-o)"
  >
    <div>
      <ul class="z-subnav z-subnav-primary">
        <li class="z-active" data-filter-control><a href="#">All</a></li>
      </ul>
    </div>
    <div>
      <ul class="z-subnav z-subnav-primary">
        <li data-filter-control="[data-color='white']">
          <a href="#">White</a>
        </li>
        <li data-filter-control="[data-color='blue']">
          <a href="#">Blue</a>
        </li>
        <li data-filter-control="[data-color='black']">
          <a href="#">Black</a>
        </li>
      </ul>
    </div>
    <div>
      <ul class="z-subnav z-subnav-primary">
        <li data-filter-control="[data-size='small']">
          <a href="#">Small</a>
        </li>
        <li data-filter-control="[data-size='medium']">
          <a href="#">Medium</a>
        </li>
        <li data-filter-control="[data-size='large']">
          <a href="#">Large</a>
        </li>
      </ul>
    </div>
  </div>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3"
  >
    <li class="p" data-color="white" data-size="large" style="--p: 4">
      <div class="h" style="--h: 96">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="small" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="white" data-size="medium" style="--p: 4">
      <div class="h" style="--h: 80">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="white" data-size="small" style="--p: 4">
      <div class="h" style="--h: 60">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="medium" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="small" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="medium" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="large" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 96; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="large" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 96; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="white" data-size="large" style="--p: 4">
      <div class="h" style="--h: 96">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="medium" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="small" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<z-filter target=".js-filter">
  <ul>
    <li data-filter-control="[data-color='blue']"><a href="#"></a></li>
  </ul>

  <ul>
    <li data-filter-control="[data-size='small']"><a href="#"></a></li>
  </ul>

  <ul class="js-filter">
    <li data-color="blue" data-size="small"></li>
  </ul>
</z-filter>
```

### Groups

To filter items by multiple criteria at the same time, the filter controls need to be grouped. Add the `group: NAME` option to the `data-filter-control` attribute and define group names for the metadata.

> **Warning:** The legacy demo laid the items out with the masonry grid engine (`data-z-grid`), which is retired in 0.8. The items keep their heights and render in the normal `display-grid` layout; grouped filtering is unchanged.

```html
<z-filter target=".js-filter">
  <div
    class="display-flex gap-x divide-x border/o"
    style="--gap-x: 4; --divide-x: 1; --border: var(--z-border); --border-o: var(--z-border-o)"
  >
    <div>
      <ul class="z-subnav z-subnav-primary">
        <li class="z-active" data-filter-control><a href="#">All</a></li>
      </ul>
    </div>
    <div>
      <ul class="z-subnav z-subnav-primary">
        <li
          data-filter-control="filter: [data-color='white']; group: data-color"
        >
          <a href="#">White</a>
        </li>
        <li
          data-filter-control="filter: [data-color='blue']; group: data-color"
        >
          <a href="#">Blue</a>
        </li>
        <li
          data-filter-control="filter: [data-color='black']; group: data-color"
        >
          <a href="#">Black</a>
        </li>
      </ul>
    </div>
    <div>
      <ul class="z-subnav z-subnav-primary">
        <li data-filter-control="filter: [data-size='small']; group: size">
          <a href="#">Small</a>
        </li>
        <li data-filter-control="filter: [data-size='medium']; group: size">
          <a href="#">Medium</a>
        </li>
        <li data-filter-control="filter: [data-size='large']; group: size">
          <a href="#">Large</a>
        </li>
      </ul>
    </div>
  </div>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3"
  >
    <li class="p" data-color="white" data-size="large" style="--p: 4">
      <div class="h" style="--h: 96">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="small" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="white" data-size="medium" style="--p: 4">
      <div class="h" style="--h: 80">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="white" data-size="small" style="--p: 4">
      <div class="h" style="--h: 60">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="medium" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="small" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="medium" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="large" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 96; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="large" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 96; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="white" data-size="large" style="--p: 4">
      <div class="h" style="--h: 96">
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="blue" data-size="medium" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>

    <li class="p" data-color="black" data-size="small" style="--p: 4">
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">Item</div>
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<z-filter target=".js-filter">
  <ul>
    <li data-filter-control="filter: [data-color='blue']; group: color">
      <a href="#"></a>
    </li>
    <li data-filter-control="filter: [data-color='white']; group: color">
      <a href="#"></a>
    </li>
  </ul>

  <ul>
    <li data-filter-control="filter: [data-size='small']; group: size">
      <a href="#"></a>
    </li>
    <li data-filter-control="filter: [data-size='large']; group: size">
      <a href="#"></a>
    </li>
  </ul>

  <ul class="js-filter">
    <li data-color="blue" data-size="small"></li>
  </ul>
</z-filter>
```

### Sorting

To sort items alphanumerically, add the `sort: ATTRIBUTE` option to the `data-filter-control` attribute and define the metadata attribute by which the items should be sorted. By default, items are sorted in ascending order; add `order: desc` to sort in descending order.

```html
<z-filter target=".js-filter">
  <ul class="z-subnav z-subnav-primary">
    <li class="z-active" data-filter-control="sort: data-date">
      <a href="#">Asc</a>
    </li>
    <li data-filter-control="sort: data-date; order: desc">
      <a href="#">Desc</a>
    </li>
  </ul>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols gap text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3; --gap: 4"
  >
    <li data-date="2016-06-01">
      <div class="p" style="--p: 4">2016-06-01</div>
    </li>

    <li data-date="2016-12-13">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        2016-12-13
      </div>
    </li>

    <li data-date="2017-05-20">
      <div class="p" style="--p: 4">2017-05-20</div>
    </li>

    <li data-date="2017-09-17">
      <div class="p" style="--p: 4">2017-09-17</div>
    </li>

    <li data-date="2017-11-03">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        2017-11-03
      </div>
    </li>

    <li data-date="2017-12-25">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        2017-12-25
      </div>
    </li>

    <li data-date="2018-01-30">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        2018-01-30
      </div>
    </li>

    <li data-date="2018-02-01">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        2018-02-01
      </div>
    </li>

    <li data-date="2018-03-11">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        2018-03-11
      </div>
    </li>

    <li data-date="2018-06-13">
      <div class="p" style="--p: 4">2018-06-13</div>
    </li>

    <li data-date="2018-10-27">
      <div
        class="bg p color"
        style="--bg: var(--color-blue-500); --p: 4; --color: var(--color-blue-50)"
      >
        2018-10-27
      </div>
    </li>

    <li data-date="2018-12-02">
      <div
        class="bg p color"
        style="--bg: var(--color-black); --p: 4; --color: var(--color-white)"
      >
        2018-12-02
      </div>
    </li>
  </ul>
</z-filter>
```

```html
<z-filter target=".js-filter">
  <ul>
    <li data-filter-control="sort: data-color"><a href="#"></a></li>
    <li data-filter-control="sort: data-color; order: desc">
      <a href="#"></a>
    </li>
  </ul>

  <ul class="js-filter">
    <li data-color="blue"></li>
  </ul>
</z-filter>
```

### Masonry Grid

A filter is often applied to a grid of mixed-height items. The filter transition works with any kind of layout no matter how the items are positioned. This comprehensive example combines color and size filters with ascending/descending sort controls (the sort icons use `<z-icon>`).

> **Warning:** The legacy demo used the masonry grid engine (`data-z-grid`), which is retired in 0.8. The items keep their heights and render in the normal `display-grid` layout; filtering and sorting are unchanged.

```html
<z-filter target=".js-filter">
  <div class="display-flex items-center justify-between">
    <div class="flex-1">
      <div
        class="display-flex gap-x [divide-x] border/o"
        style="--gap-x: 4; --divide-x: 1px; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        <div>
          <ul class="z-subnav z-subnav-primary">
            <li class="z-active" data-filter-control>
              <a href="#">All</a>
            </li>
          </ul>
        </div>
        <div>
          <ul class="z-subnav z-subnav-primary">
            <li data-filter-control="[data-color='white']">
              <a href="#">White</a>
            </li>
            <li data-filter-control="[data-color='blue']">
              <a href="#">Blue</a>
            </li>
            <li data-filter-control="[data-color='black']">
              <a href="#">Black</a>
            </li>
          </ul>
        </div>
        <div>
          <ul class="z-subnav z-subnav-primary">
            <li data-filter-control="[data-size='small']">
              <a href="#">Small</a>
            </li>
            <li data-filter-control="[data-size='medium']">
              <a href="#">Medium</a>
            </li>
            <li data-filter-control="[data-size='large']">
              <a href="#">Large</a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="display-flex flex-none gap-x" style="--gap-x: 4">
      <span class="z-active" data-filter-control="sort: data-name">
        <a class="z-icon-link" href="#" aria-label="Sort ascending">
          <z-icon icon="arrow-down"></z-icon>
        </a>
      </span>
      <span data-filter-control="sort: data-name; order: desc">
        <a class="z-icon-link" href="#" aria-label="Sort descending">
          <z-icon icon="arrow-up"></z-icon>
        </a>
      </span>
    </div>
  </div>

  <ul
    class="js-filter mt display-grid grid-cols md:grid-cols text-center"
    style="--mt: 4; --grid-cols: 2; --md-grid-cols: 3"
  >
    <li
      class="p"
      data-name="A"
      data-color="white"
      data-size="large"
      style="--p: 4"
    >
      <div class="h" style="--h: 96">
        <div class="z-position-center">A</div>
      </div>
    </li>

    <li
      class="p"
      data-name="B"
      data-color="blue"
      data-size="small"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">B</div>
      </div>
    </li>

    <li
      class="p"
      data-name="C"
      data-color="white"
      data-size="medium"
      style="--p: 4"
    >
      <div class="h" style="--h: 80">
        <div class="z-position-center">C</div>
      </div>
    </li>

    <li
      class="p"
      data-name="D"
      data-color="white"
      data-size="small"
      style="--p: 4"
    >
      <div class="h" style="--h: 60">
        <div class="z-position-center">D</div>
      </div>
    </li>

    <li
      class="p"
      data-name="E"
      data-color="black"
      data-size="medium"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">E</div>
      </div>
    </li>

    <li
      class="p"
      data-name="F"
      data-color="black"
      data-size="small"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">F</div>
      </div>
    </li>

    <li
      class="p"
      data-name="G"
      data-color="blue"
      data-size="medium"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">G</div>
      </div>
    </li>

    <li
      class="p"
      data-name="H"
      data-color="black"
      data-size="large"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 96; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">H</div>
      </div>
    </li>

    <li
      class="p"
      data-name="I"
      data-color="blue"
      data-size="large"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 96; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">I</div>
      </div>
    </li>

    <li
      class="p"
      data-name="J"
      data-color="white"
      data-size="large"
      style="--p: 4"
    >
      <div class="h" style="--h: 96">
        <div class="z-position-center">J</div>
      </div>
    </li>

    <li
      class="p"
      data-name="K"
      data-color="blue"
      data-size="medium"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 80; --bg: var(--color-blue-500); --color: var(--color-blue-50)"
      >
        <div class="z-position-center">K</div>
      </div>
    </li>

    <li
      class="p"
      data-name="L"
      data-color="black"
      data-size="small"
      style="--p: 4"
    >
      <div
        class="h bg color"
        style="--h: 60; --bg: var(--color-black); --color: var(--color-white)"
      >
        <div class="z-position-center">L</div>
      </div>
    </li>
  </ul>
</z-filter>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `target` | `string` | `''` | — | Selector of the container(s) whose children are filtered. Defaults to owned `[data-filter-target]` descendants; a selector with no internal match falls back to the document, so external lists work too. |
| `sel-active` | `string` | `''` | — | Selector seeding the initial state from matching controls (e.g. `.z-active`); `false` disables seeding. Without it, controls carrying the active class seed the state. |
| `animation` | `FilterAnimation` | `'slide'` | — | Transition style when items show/hide: `slide` (FLIP move/resize), `fade`, `delayed-fade` (staggered fade), or `none`/`false`/empty for instant updates. |
| `no-animation` | `boolean` | `false` | — | Disables all transition animation regardless of `animation`. |
| `duration` | `number` | `250` | — | Transition duration in milliseconds (default 250). |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `active`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `active` | `z-active` | ✓ | — | Class toggled on controls whose filter/sort configuration matches the current state (default `z-active`). |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-filter:after-filter` | — | `{ state: FilterState; matchingCount: number; totalCount: number }` | Fires after the state is applied with `state`, `matchingCount`, and `totalCount`. |
| `z-filter:before-filter` | ✓ | `{ state: { filter: { [x: string]: string; }; sort: string[]; }; previousState: FilterState }` | Cancelable; fires before a state change with `state` and `previousState` in detail. `preventDefault()` keeps the current state. |
| `z-filter:change` | — | `{ state: FilterState; matchingCount: number; totalCount: number }` | Fires after every applied state change, with the same detail as `after-filter`. |
| `z-filter:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `apply()` | `controlEl: HTMLElement`, `animate?: boolean = true` | `Promise<void>` | Applies a control element's configuration (as if it were clicked), optionally without animation. |
| `getState()` | — | `FilterState` | Returns a copy of the current state: `filter` (group → selector map) and `sort` (`[key, order]` or `[]`). |
| `refresh()` | — | `void` | Re-indexes items, re-syncs control classes/ARIA, and re-applies the current state without events. |
| `reset()` | `animate?: boolean = true` | `Promise<void>` | Clears all filters and sorting (back to the original order). |
| `setState()` | `state: Partial<FilterState>`, `animate?: boolean = true` | `Promise<void>` | Sets the state directly, firing `before-filter`/`after-filter`/`change`; resolves when transitions finish. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-filter` | — | `descendant` | `config` | On a control: the CSS selector an item must match to stay visible. Empty value shows all items. |
| `data-filter-control` | — | `descendant` | `config` | Marks a clickable control. The value is a filter selector, or `filter: …; group: …; sort: …; order: …` options; separate `data-filter`/`data-group`/`data-sort`/`data-order` attributes override the parsed keys. |
| `data-filter-empty` | — | `descendant` | `config` | Marks an empty-state element; shown only when no items match. |
| `data-filter-target` | — | `descendant` | `config` | Marks a container whose children are filtered when `target` is unset. |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |
| `data-group` | — | `descendant` | `config` | On a control: names an independent filter group, so several groups can be active at once (AND-combined). |
| `data-order` | `asc`, `desc` | `descendant` | `trigger` | Sort direction on a sort control: `asc` (default) or `desc`. |
| `data-sort` | — | `descendant` | `config` | On a control: the attribute to sort by (`data-<key>` is also checked), or `:text` for text content. Empty value clears sorting. Numeric values sort numerically. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Enter` / `Space` | Activates the focused filter control (native buttons/links keep their default behavior). | — |

## Accessibility

> Controls get `aria-pressed` (or `aria-selected` for `role="tab"`) reflecting whether their configuration is active, and are kept button-accessible.

> Hidden items receive both `hidden` and `display: none` so they leave the layout and accessibility tree.

## Notes

- Sorting reorders the DOM; clearing the sort restores the original item order.
- A MutationObserver re-applies the state when items are added or removed, including in external targets.
- Items marked `data-filter-empty` and `<template>` children are never treated as filterable items.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Sortable](https://0build.dev/docs/components/sortable.md)
