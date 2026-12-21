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

## Reference inventories

- [CSS Variables (59)](https://0build.dev/docs/components/nav/css-vars.md)
- [CSS Classes (10)](https://0build.dev/docs/components/nav/css-classes.md)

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
