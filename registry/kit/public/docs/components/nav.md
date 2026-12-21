# Nav (`.z-nav`)

> Vertical and horizontal navigation lists with headers, dividers, nested sub-navs, and dropdown/subnav presentations.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

To apply this component, use the following classes.

```html
<div class="max-w-sm">
  <ul class="z-nav z-nav-default">
    <li class="z-active"><a href="#">Active</a></li>
    <li><a href="#">Item</a></li>
    <li><a href="#">Item</a></li>
  </ul>
</div>
```

### Nested navs

Add the `.z-parent` class to an item to turn it into a parent. Add the `.z-nav-sub` class to a `<ul>` element inside the item to create the subnav.

```html
<div class="max-w-sm">
  <ul class="z-nav z-nav-default">
    <li class="z-active"><a href="#">Active</a></li>
    <li class="z-parent">
      <a href="#">Parent</a>
      <ul class="z-nav-sub">
        <li><a href="#">Sub item</a></li>
        <li>
          <a href="#">Sub item</a>
          <ul>
            <li><a href="#">Sub item</a></li>
            <li><a href="#">Sub item</a></li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>
</div>
```

### Accordion

By default, child menu items are always visible. Wrap a `.z-nav` list in `<z-accordion>` (with optional `multiple` attribute) to add collapsible accordion behavior.

### Basic

Child lists marked `hidden` start collapsed. Opening one parent closes the others.

```html
<div class="max-w-sm">
  <z-accordion>
    <ul class="z-nav z-nav-default">
      <li class="z-active"><a href="#">Active</a></li>
      <li class="z-parent">
        <a href="#">Parent</a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li>
            <a href="#">Sub item</a>
            <ul>
              <li><a href="#">Sub item</a></li>
              <li><a href="#">Sub item</a></li>
            </ul>
          </li>
        </ul>
      </li>
      <li class="z-parent">
        <a href="#">Parent</a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
    </ul>
  </z-accordion>
</div>
```

### With toggle icon

Add a `.z-nav-parent-icon` inside the parent link to show a chevron.

```html
<div class="max-w-sm">
  <z-accordion>
    <ul class="z-nav z-nav-default">
      <li class="z-active"><a href="#">Active</a></li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li>
            <a href="#">Sub item</a>
            <ul>
              <li><a href="#">Sub item</a></li>
              <li><a href="#">Sub item</a></li>
            </ul>
          </li>
        </ul>
      </li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
    </ul>
  </z-accordion>
</div>
```

### Multiple open

Add `multiple` to `<z-accordion>` to keep several parents open at once.

```html
<div class="max-w-sm">
  <z-accordion multiple>
    <ul class="z-nav z-nav-default">
      <li class="z-active"><a href="#">Active</a></li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li>
            <a href="#">Sub item</a>
            <ul>
              <li><a href="#">Sub item</a></li>
              <li><a href="#">Sub item</a></li>
            </ul>
          </li>
        </ul>
      </li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
    </ul>
  </z-accordion>
</div>
```

### Header and divider

Add one of the following classes to a list item to create a header or a divider between items.

```html
<div class="max-w-sm">
  <ul class="z-nav z-nav-default">
    <li class="z-nav-header">Header</li>
    <li><a href="#">Item</a></li>
    <li><a href="#">Item</a></li>
    <li class="z-nav-divider"></li>
    <li><a href="#">Item</a></li>
  </ul>
</div>
```

### Subtitle

Add a second line under an item label with the `z-text-small` class and a muted color.

```html
<div class="max-w-sm">
  <ul class="z-nav z-nav-default">
    <li class="z-active">
      <a href="#"
        ><div>
          Active
          <div class="z-text-small color" style="--color: var(--z-muted-f)">
            Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do.
          </div>
        </div></a
      >
    </li>
    <li>
      <a href="#"
        ><div>
          Item
          <div class="z-text-small color" style="--color: var(--z-muted-f)">
            Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do.
          </div>
        </div></a
      >
    </li>
    <li>
      <a href="#"
        ><div>
          Item
          <div class="z-text-small color" style="--color: var(--z-muted-f)">
            Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do.
          </div>
        </div></a
      >
    </li>
    <li>
      <a href="#"
        ><div>
          Item
          <div class="z-text-small color" style="--color: var(--z-muted-f)">
            Subtitle lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do.
          </div>
        </div></a
      >
    </li>
  </ul>
</div>
```

### Default modifier

Add the `.z-nav-default` class to give the nav its default style. You can place the nav inside cards or anywhere else in your content.

```html
<div class="z-card z-card-body max-w-sm">
  <z-accordion>
    <ul class="z-nav z-nav-default">
      <li class="z-active"><a href="#">Active</a></li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
      <li class="z-nav-header">Header</li>
      <li>
        <a href="#">
          <z-icon class="mr size" style="--mr: 2; --size: 4" icon="table"></z-icon>
          Item
        </a>
      </li>
      <li>
        <a href="#">
          <z-icon class="mr size" style="--mr: 2; --size: 4" icon="bell"></z-icon>
          Item
        </a>
      </li>
      <li class="z-nav-divider"></li>
      <li>
        <a href="#">
          <z-icon class="mr size" style="--mr: 2; --size: 4" icon="trash"></z-icon>
          Item
        </a>
      </li>
    </ul>
  </z-accordion>
</div>
```

### Alternative layout

Add `.z-nav-alt` class to give the nav a more distinct styling.

### Basic

`.z-nav-alt` combined with an accordion.

```html
<div class="max-w-sm">
  <z-accordion>
    <ul class="z-nav z-nav-alt">
      <li class="z-active"><a href="#">Active</a></li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
      <li class="z-parent">
        <a href="#">
          Parent
          <span class="z-nav-parent-icon">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </a>
        <ul class="z-nav-sub" hidden>
          <li><a href="#">Sub item</a></li>
          <li><a href="#">Sub item</a></li>
        </ul>
      </li>
      <li><a href="#">Item</a></li>
    </ul>
  </z-accordion>
</div>
```

### Custom colors

Override the `--z-nav-item-active-*`, `--z-nav-item-hover-*` and `--z-nav-sub-active-bg` variables to restyle the active and hover states.

```html
<div class="max-w-sm">
  <ul
    class="z-nav z-nav-alt"
    style="
      --z-nav-item-active-bg: var(--color-purple-500);
      --z-nav-item-active-bg-o: 100%;
      --z-nav-item-active-color: var(--color-white);

      --z-nav-item-hover-bg: var(--color-purple-600);
      --z-nav-item-hover-bg-o: 100%;
      --z-nav-item-hover-color: var(--color-purple-100);
    "
  >
    <li class="z-active">
      <a href="#">Custom Purple</a>
      <ul
        class="z-nav-sub"
        style="--z-nav-sub-active-bg: var(--color-green-400)"
      >
        <li class="z-active">
          <a href="#">Active with green indicator</a>
        </li>
        <li><a href="#">Another item</a></li>
      </ul>
    </li>
    <li><a href="#">Regular Item</a></li>
  </ul>
</div>
```

### Nav in Dropdown

Add the `.z-dropdown-nav` class to place a nav inside a `<z-drop dropdown>` menu.

```html
<div class="z-inline">
  <button class="z-button z-button-default" type="button">Hover</button>
  <z-drop mode="hover" dropdown>
    <template data-fn="template">
      <ul class="z-nav z-dropdown-nav">
        <li class="z-active"><a href="#">Active</a></li>
        <li class="z-nav-divider"></li>
        <li class="z-nav-header">Header</li>
        <li><a href="#">Item</a></li>
        <li><a href="#">Item</a></li>
      </ul>
    </template>
  </z-drop>
</div>
```

### Nav in drawer

Place a `.z-nav` inside a `<z-drawer>` panel with no extra drawer-specific nav modifier needed.

```html
<button class="z-button z-button-default" data-toggle="#nav-drawer" type="button">
  Open
</button>

<z-drawer id="nav-drawer" placement="left">
  <template data-fn="template">
    <div class="z-modal-body">
      <z-accordion>
        <ul class="z-nav z-nav-alt">
          <li class="z-active"><a href="#">Active</a></li>
          <li class="z-parent">
            <a href="#">
              Parent
              <span class="z-nav-parent-icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </a>
            <ul class="z-nav-sub" hidden>
              <li><a href="#">Sub item</a></li>
              <li><a href="#">Sub item</a></li>
            </ul>
          </li>
          <li class="z-parent">
            <a href="#">
              Parent
              <span class="z-nav-parent-icon">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </a>
            <ul class="z-nav-sub" hidden>
              <li><a href="#">Sub item</a></li>
              <li><a href="#">Sub item</a></li>
            </ul>
          </li>
          <li><a href="#">Item</a></li>
        </ul>
      </z-accordion>
    </div>
  </template>
</z-drawer>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-dropdown-nav-divider-border-color` | `var(--z-border)` | `.z-dropdown-nav` | `border-color` | Dropdown divider base color, mixed with transparency using `--z-dropdown-nav-divider-border-color-o`. |
| `--z-dropdown-nav-divider-border-color-o` | `var(--z-border-o)` | `.z-dropdown-nav` | `border-color` | Dropdown divider opacity percentage used in the mix. |
| `--z-dropdown-nav-divider-border-width` | `1px` | `.z-dropdown-nav` | — | Border width of dropdown dividers. |
| `--z-dropdown-nav-divider-margin` | `0` | `.z-dropdown-nav` | — | Margin of dropdown dividers. |
| `--z-dropdown-nav-header-margin` | `0.25rem` | `.z-dropdown-nav` | `margin` | Margin of dropdown section headers. |
| `--z-dropdown-nav-header-padding` | `0.375rem 0.25rem` | `.z-dropdown-nav` | `padding` | Padding of dropdown section headers. |
| `--z-dropdown-nav-header-weight` | `600` | `.z-dropdown-nav` | `font-weight` | Font weight of dropdown section headers. |
| `--z-dropdown-nav-item-hover-bg` | `var(--z-accent)` | `.z-dropdown-nav` | `background-color` | Dropdown hover background base color, mixed with transparency using `--z-dropdown-nav-item-hover-bg-o`. |
| `--z-dropdown-nav-item-hover-bg-o` | `var(--z-accent-o)` | `.z-dropdown-nav` | `background-color` | Dropdown hover background opacity percentage used in the mix. |
| `--z-dropdown-nav-item-hover-color` | `var(--z-accent-f)` | `.z-dropdown-nav` | `color` | Dropdown hover text base color, mixed with transparency using `--z-dropdown-nav-item-hover-color-o`. |
| `--z-dropdown-nav-item-hover-color-o` | `100%` | `.z-dropdown-nav` | `color` | Dropdown hover text opacity percentage used in the mix. |
| `--z-dropdown-nav-item-margin` | `0.25rem` | `.z-dropdown-nav` | `margin` | Margin between dropdown nav items. |
| `--z-dropdown-nav-item-padding` | `0.375rem 0.25rem` | `.z-dropdown-nav` | `padding` | Padding of dropdown nav item links. |
| `--z-nav-divider-color` | `var(--z-border)` | `.z-nav-divider` | `border-color` | Divider base color, mixed with transparency using `--z-nav-divider-color-o`. |
| `--z-nav-divider-color-o` | `var(--z-border-o)` | `.z-nav-divider` | `border-color` | Divider opacity percentage used in the mix. |
| `--z-nav-header-color` | `currentColor` | `.z-nav` | `color` | Text color of `.z-nav-header` (default `currentColor`). |
| `--z-nav-header-font-size` | `1em` | `.z-nav` | `font-size` | Font size of `.z-nav-header` (default `1em`). |
| `--z-nav-header-font-weight` | `600` | `.z-nav` | `font-weight` | Font weight of `.z-nav-header`. |
| `--z-nav-header-margin` | `var(--z-nav-item-margin)` | `.z-nav` | `margin` | Margin of section headers. |
| `--z-nav-header-padding` | `var(--z-nav-item-padding)` | `.z-nav` | `padding` | Padding of section headers. |
| `--z-nav-item-active-bg` | `var(--z-primary)` | `.z-nav-alt` | `background-color` | Active background base color, mixed with transparency using `--z-nav-item-active-bg-o`. |
| `--z-nav-item-active-bg-o` | `100%` | `.z-nav-alt` | `background-color` | Active background opacity percentage used in the mix. |
| `--z-nav-item-active-color` | `var(--z-primary-f)` | `.z-nav-alt` | `color` | Active text base color, mixed with transparency using `--z-nav-item-active-color-o`. |
| `--z-nav-item-active-color-o` | `100%` | `.z-nav-alt` | `color` | Active text opacity percentage used in the mix. |
| `--z-nav-item-active-font-weight` | `400` | `.z-nav-alt` | `font-weight` | Font weight of the active item. |
| `--z-nav-item-bg` | `var(--z-nav-item-active-bg)` | `.z-nav-alt > li.z-active` | `background-color` | Item background base color, mixed with transparency using `--z-nav-item-bg-o`. |
| `--z-nav-item-bg-o` | `var(--z-nav-item-active-bg-o)` | `.z-nav-alt > li.z-active` | `background-color` | Item background opacity percentage used in the mix. |
| `--z-nav-item-color` | `var(--z-muted-f)` | `.z-nav` | `color` | Item text base color, mixed with transparency using `--z-nav-item-color-o`. |
| `--z-nav-item-color-o` | `100%` | `.z-nav` | `color` | Item text opacity percentage used in the mix. |
| `--z-nav-item-font-weight` | `500` | `.z-nav-default > li.z-active` | — | Font weight of nav item links. |
| `--z-nav-item-gap` | `0.5rem` | `.z-nav` | `gap` | Gap between an item's icon and label. |
| `--z-nav-item-hover-bg` | `var(--z-accent)` | `.z-nav-alt` | `background-color` | Hover background base color, mixed with transparency using `--z-nav-item-hover-bg-o`. |
| `--z-nav-item-hover-bg-o` | `4%` | `.z-nav-alt` | `background-color` | Hover background opacity percentage used in the mix. |
| `--z-nav-item-hover-color` | `var(--z-bg-f)` | `.z-nav` | `color` | Hover text base color, mixed with transparency using `--z-nav-item-hover-color-o`. |
| `--z-nav-item-hover-color-o` | `100%` | `.z-nav` | `color` | Hover text opacity percentage used in the mix. |
| `--z-nav-item-margin` | `0` | `.z-nav` | `margin` | Margin between nav items. |
| `--z-nav-item-padding` | `0.25rem 0.5rem` | `.z-nav` | `padding` | Padding of nav item links. |
| `--z-nav-radius` | `var(--z-global-radius)` | `.z-nav` | `border-radius` | Corner radius of nav items. |
| `--z-nav-sub-active-bg` | `var(--z-primary)` | `.z-nav-sub` | `background-color` | Active sub-nav background base color, mixed with transparency using `--z-nav-sub-active-bg-o`. |
| `--z-nav-sub-active-bg-o` | `100%` | `.z-nav-sub` | `background-color` | Active sub-nav background opacity percentage used in the mix. |
| `--z-nav-sub-border` | `var(--z-border)` | `.z-nav-sub, .z-nav-sub ul` | `border-color`, `border-inline-start-color` | Sub-nav border base color, mixed with transparency using `--z-nav-sub-border-o`. |
| `--z-nav-sub-border-o` | `var(--z-border-o)` | `.z-nav-sub, .z-nav-sub ul` | `border-color`, `border-inline-start-color` | Sub-nav border opacity percentage used in the mix. |
| `--z-nav-sub-border-w` | `1px` | `.z-nav` | `border-inline-start-width`, `inset-inline-start`, `width` | Sub-nav inline-start border width. |
| `--z-nav-sub-item-margin` | `0` | `.z-nav` | `margin` | Margin between sub-nav items. |
| `--z-nav-sub-item-padding` | `0.25rem 0.5rem` | `.z-nav` | `padding` | Padding of sub-nav item links. |
| `--z-subnav-item-active-background` | `var(--z-primary)` | `.z-subnav-primary` | `background-color` | Active subnav background base color, mixed with transparency using `--z-subnav-item-active-background-o`. |
| `--z-subnav-item-active-background-o` | `100%` | `.z-subnav-primary` | `background-color` | Active subnav background opacity percentage used in the mix. |
| `--z-subnav-item-active-color` | `var(--z-primary-f)` | `.z-subnav-primary` | `color` | Active subnav text base color, mixed with transparency using `--z-subnav-item-active-color-o`. |
| `--z-subnav-item-active-color-o` | `100%` | `.z-subnav-primary` | `color` | Active subnav text opacity percentage used in the mix. |
| `--z-subnav-item-active-hover-background` | `var(--z-primary)` | `.z-subnav-primary` | `background-color` | Active-hover subnav background base color, mixed with transparency using `--z-subnav-item-active-hover-background-o`. |
| `--z-subnav-item-active-hover-background-o` | `80%` | `.z-subnav-primary` | `background-color` | Active-hover subnav background opacity percentage used in the mix. |
| `--z-subnav-item-active-hover-color` | `var(--z-primary-f)` | `.z-subnav-primary` | `color` | Active-hover subnav text base color, mixed with transparency using `--z-subnav-item-active-hover-color-o`. |
| `--z-subnav-item-active-hover-color-o` | `100%` | `.z-subnav-primary` | `color` | Active-hover subnav text opacity percentage used in the mix. |
| `--z-subnav-item-color` | `var(--z-muted-f)` | `.z-subnav > * > :first-child` | `color` | Subnav text base color, mixed with transparency using `--z-subnav-item-color-o`. |
| `--z-subnav-item-color-o` | `100%` | `.z-subnav > * > :first-child` | `color` | Subnav text opacity percentage used in the mix. |
| `--z-subnav-item-height` | `auto` | `.z-subnav > * > :first-child` | `height` | Height of subnav items. |
| `--z-subnav-item-hover-color` | `var(--z-primary)` | `.z-subnav > * > :first-child` | `color` | Subnav hover text base color, mixed with transparency using `--z-subnav-item-hover-color-o`. |
| `--z-subnav-item-hover-color-o` | `100%` | `.z-subnav > * > :first-child` | `color` | Subnav hover text opacity percentage used in the mix. |
| `--z-subnav-item-padding` | `0 1rem` | `.z-subnav > * > :first-child` | `padding` | Padding of subnav items. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-dropdown-nav` | `element` | `.z-nav` | Nav presentation used inside dropdowns. |
| `.z-nav` | `root` | `.z-nav` | Root class of the navigation list. |
| `.z-nav-alt` | `modifier` | `.z-nav` | Alternate item presentation with active background styling. |
| `.z-nav-default` | `modifier` | `.z-nav` | Default item presentation with padded, rounded links. |
| `.z-nav-divider` | `element` | `.z-nav` | Separator between nav sections. |
| `.z-nav-header` | `element` | `.z-nav` | Non-interactive section header inside the list. |
| `.z-nav-parent-icon` | `element` | `.z-nav` | Chevron icon on parent items, rotated while open. |
| `.z-nav-sub` | `element` | `.z-nav` | Nested sub-navigation list with an inline-start border. |
| `.z-subnav` | `element` | `.z-nav` | Horizontal sub-navigation bar. |
| `.z-subnav-primary` | `modifier` | `.z-nav` | Primary subnav presentation with active item styling. |

## Accessibility

> Mark the current page link with `aria-current="page"`; the active class is applied by consumers or the accordion controller in nav mode.

> Nested sub-navs can be driven by `z-accordion` in nav mode (see the accordion recipes).

## Notes

- Nav is a CSS layer: structure is a `ul`/`li` list with links; headers use `.z-nav-header`, dividers `.z-nav-divider`.
- `.z-dropdown-nav` is the presentation used inside `z-drop` dropdowns.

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

- [Accordion](https://0build.dev/docs/components/accordion.md)
- [Drop](https://0build.dev/docs/components/drop.md)
- [Pagination](https://0build.dev/docs/components/pagination.md)
