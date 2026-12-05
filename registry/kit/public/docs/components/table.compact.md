# Table (`.z-table`)

> Table styling with divider, striped, hover, and size variants plus a responsive label layout.

- **Kind:** css
- **Category:** data

## Examples

### Usage

To apply this component, add the `.z-table` class to a `<table>` element.

```html
<table class="z-table">
  <caption>
    Table Caption
  </caption>
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Table Footer</td>
      <td>Table Footer</td>
      <td>Table Footer</td>
    </tr>
  </tfoot>
</table>
```

### Divider modifier

Add the `.z-table-divider` class to display a divider between table rows.

```html
<table class="z-table z-table-divider">
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
</table>
```

### Striped modifier

Add zebra-striping to a table by adding the `.z-table-striped` class.

```html
<table class="z-table z-table-striped">
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
</table>
```

### Hover modifier

Add the `.z-table-hover` class to display a hover state on table rows.

```html
<table class="z-table z-table-divider z-table-hover">
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
</table>
```

### Size modifiers

Add the `.z-table-small` or `.z-table-large` class to a table to make it smaller or larger.

```html
<table class="z-table-sm z-table z-table-divider">
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
</table>

<table class="z-table-large z-table z-table-divider mt" style="--mt: 4">
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
</table>
```

### Justify modifier

To remove the outer padding of the first and last columns so that they are flush with the table, add the `.z-table-justify` class.

```html
<table class="z-table z-table-divider z-table-justify">
  <thead>
    <tr>
      <th class="w" style="--w: 40">Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </td>
      <td>
        <button class="z-button z-button-default" type="button">Button</button>
      </td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </td>
      <td>
        <button class="z-button z-button-default" type="button">Button</button>
      </td>
    </tr>
  </tbody>
</table>
```

### Alignment modifier

To vertically center table content, just add the `.z-table-middle` class. You can also apply the class to `<tr>` or `<td>` elements for a more specific selection.

```html
<table class="z-table z-table-middle z-table-divider">
  <thead>
    <tr>
      <th class="w" style="--w: 40">Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </td>
      <td>
        <button class="z-button z-button-default" type="button">Button</button>
      </td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </td>
      <td>
        <button class="z-button z-button-default" type="button">Button</button>
      </td>
    </tr>
  </tbody>
</table>
```

### Responsive table

If your table happens to be wider than its container element or would eventually get too big on a specific viewport width, just wrap it inside a `<div>` element and add the `.z-overflow-auto` class. This creates a container that provides a horizontal scrollbar whenever the elements inside it are wider than the container itself.

### Horizontal scroll

A wide table inside `.z-overflow-auto` scrolls sideways.

```html
<div class="z-overflow-auto">
  <table class="z-table-small z-table z-table-divider">
    <thead>
      <tr>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
        <th>Table Heading</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
      </tr>
      <tr>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
      </tr>
      <tr>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
        <td>Table Data</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Stacked cells

On small screens, `.z-table-responsive.z-table-responsive-stack` shows each cell on its own line. The cell's `data-label` appears above its value.

```html
<table
  class="z-table z-table-divider z-table-responsive z-table-responsive-stack"
>
  <thead>
    <tr>
      <th>Table Heading</th>
      <th>Table Heading</th>
      <th>Table Heading</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="Product Name">Table Data</td>
      <td data-label="Product Name">Table Data</td>
      <td data-label="Product Name">Table Data</td>
    </tr>
    <tr>
      <td data-label="Product Name">Table Data</td>
      <td data-label="Product Name">Table Data</td>
      <td data-label="Product Name">Table Data</td>
    </tr>
    <tr>
      <td data-label="Product Name">Table Data</td>
      <td data-label="Product Name">Table Data</td>
      <td data-label="Product Name">Table Data</td>
    </tr>
  </tbody>
</table>
```

### Column width modifier

To modify the column width or content, you can use one of the following classes. You just need to add this class to one of the column cells.

```html
<table class="z-table z-table-divider">
  <thead>
    <tr>
      <th class="z-table-shrink">Shrink</th>
      <th class="z-table-expand">Expand</th>
      <th class="w" style="--w: 40">Width Small</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
    <tr>
      <td>Table Data</td>
      <td>Table Data</td>
      <td>Table Data</td>
    </tr>
  </tbody>
</table>
```

### Utilities

To optimize the display of table cells and their specific content, you can add one of the following classes.

```html
<div class="z-overflow-auto">
  <table class="z-table z-table-middle z-table-divider z-table-hover">
    <thead>
      <tr>
        <th class="z-table-shrink"></th>
        <th class="z-table-shrink">Preserve</th>
        <th class="z-table-expand">Expand + Link</th>
        <th class="w" style="--w: 40">Truncate</th>
        <th class="z-table-shrink text-nowrap">Shrink + Nowrap</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <input class="z-checkbox" type="checkbox" aria-label="Checkbox" />
        </td>
        <td>
          <img
            class="z-preserve-width rounded-full"
            src="https://i.pravatar.cc/150?img=12"
            width="40"
            height="40"
            alt=""
          />
        </td>
        <td class="z-table-link">
          <a class="z-link-reset" href=""
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.</a
          >
        </td>
        <td class="z-text-truncate">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </td>
        <td class="text-nowrap">Lorem ipsum dolor</td>
      </tr>
      <tr>
        <td>
          <input class="z-checkbox" type="checkbox" aria-label="Checkbox" />
        </td>
        <td>
          <img
            class="z-preserve-width rounded-full"
            src="https://i.pravatar.cc/150?img=12"
            width="40"
            height="40"
            alt=""
          />
        </td>
        <td class="z-table-link">
          <a class="z-link-reset" href=""
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.</a
          >
        </td>
        <td class="z-text-truncate">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </td>
        <td class="text-nowrap">Lorem ipsum dolor</td>
      </tr>
      <tr>
        <td>
          <input class="z-checkbox" type="checkbox" aria-label="Checkbox" />
        </td>
        <td>
          <img
            class="z-preserve-width rounded-full"
            src="https://i.pravatar.cc/150?img=12"
            width="40"
            height="40"
            alt=""
          />
        </td>
        <td class="z-table-link">
          <a class="z-link-reset" href=""
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.</a
          >
        </td>
        <td class="z-text-truncate">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </td>
        <td class="text-nowrap">Lorem ipsum dolor</td>
      </tr>
      <tr>
        <td>
          <input class="z-checkbox" type="checkbox" aria-label="Checkbox" />
        </td>
        <td>
          <img
            class="z-preserve-width rounded-full"
            src="https://i.pravatar.cc/150?img=12"
            width="40"
            height="40"
            alt=""
          />
        </td>
        <td class="z-table-link">
          <a class="z-link-reset" href=""
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.</a
          >
        </td>
        <td class="z-text-truncate">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </td>
        <td class="text-nowrap">Lorem ipsum dolor</td>
      </tr>
    </tbody>
  </table>
</div>
```

## Reference inventories

- [CSS Variables (24)](https://next.0build.dev/docs/components/table/css-vars.md)
- [CSS Classes (14)](https://next.0build.dev/docs/components/table/css-classes.md)

## Notes

- In the responsive layout, give each body cell a `data-label` attribute with its column header text; it renders via `::before`.
- Mark a selected row with `z-active` for the info-tinted highlight.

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
