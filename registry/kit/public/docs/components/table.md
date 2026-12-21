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
<table class="z-table-small z-table z-table-divider">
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

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-table-active-bg` | `var(--z-info)` | `.z-table > tr.z-active, .z-table tbody tr.z-active` | `background-color` | Background of rows marked with `z-active`. |
| `--z-table-active-bg-o` | `8%` | `.z-table > tr.z-active, .z-table tbody tr.z-active` | `background-color` | Opacity applied to the active row background. |
| `--z-table-caption-color` | `var(--z-muted-f)` | `.z-table caption` | `color` | Caption text color. |
| `--z-table-caption-color-o` | `100%` | `.z-table caption` | `color` | Opacity applied to the caption color. |
| `--z-table-caption-font-size` | `0.875rem` | `.z-table caption` | `font-size` | Caption font size. |
| `--z-table-cell-padding` | `1rem 0.75rem` | `.z-table` | `left`, `padding`, `padding-left`, `top` | Padding of header and body cells. |
| `--z-table-expand-min-width` | `10rem` | `.z-table-expand` | `min-width` | Minimum width of `z-table-expand` cells. |
| `--z-table-footer-font-size` | `0.875rem` | `.z-table tfoot` | `font-size` | Font size of the footer (`tfoot`). |
| `--z-table-header-color` | `var(--z-muted-f)` | `.z-table th` | `color` | Header text color. |
| `--z-table-header-color-o` | `100%` | `.z-table th` | `color` | Opacity applied to the header text color. |
| `--z-table-header-font-size` | `0.875rem` | `.z-table th` | `font-size` | Header font size. |
| `--z-table-header-font-weight` | `normal` | `.z-table th` | `font-weight` | Header font weight. |
| `--z-table-hover-bg` | `var(--z-muted)` | `.z-table-hover > tr:hover, .z-table-hover tbody tr:hover` | `background-color` | Row background on hover. |
| `--z-table-hover-bg-o` | `var(--z-muted-o)` | `.z-table-hover > tr:hover, .z-table-hover tbody tr:hover` | `background-color` | Opacity applied to the hover background. |
| `--z-table-hover-transition` | `background-color 150ms ease-in-out` | `.z-table-hover > tr:hover, .z-table-hover tbody tr:hover` | `transition` | Transition applied to the hover background. |
| `--z-table-responsive-label-color` | `var(--z-muted-f)` | `.z-table-responsive` | `color` | Label text color in the responsive layout. |
| `--z-table-responsive-label-color-o` | `100%` | `.z-table-responsive` | `color` | Opacity applied to the responsive label color. |
| `--z-table-responsive-label-size` | `0.875rem` | `.z-table-responsive` | `font-size` | Label font size in the responsive layout. |
| `--z-table-responsive-label-weight` | `500` | `.z-table-responsive` | `font-weight` | Label font weight in the responsive layout. |
| `--z-table-responsive-label-width` | `50%` | `.z-table-responsive` | `padding-left`, `width` | Width of the label column in the responsive layout. |
| `--z-table-responsive-padding-y` | `0.5rem` | `.z-table-responsive` | `padding-bottom`, `padding-top` | Vertical cell padding in the responsive layout. |
| `--z-table-responsive-stack-gap` | `0.25rem` | `.z-table-responsive.z-table-responsive-stack td[data-label]::before` | `margin-bottom` | Gap between label and value in the stacked responsive variant. |
| `--z-table-striped-bg` | `var(--z-muted)` | `.z-table-striped > tr:nth-of-type(odd), .z-table-striped tbody tr:nth-of-type(odd)` | `background-color` | Background of odd striped rows. |
| `--z-table-striped-bg-o` | `var(--z-muted-o)` | `.z-table-striped > tr:nth-of-type(odd), .z-table-striped tbody tr:nth-of-type(odd)` | `background-color` | Opacity applied to the striped background. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-table` | `root` | `.z-table` | Full-width collapsed table with padded cells. |
| `.z-table-divider` | `modifier` | `.z-table` | Top border on every row except the first. |
| `.z-table-expand` | `utility` | `.z-table` | Cell utility: minimum width so the column claims free space. |
| `.z-table-hover` | `modifier` | `.z-table` | Tinted background on row hover with a short transition. |
| `.z-table-justify` | `modifier` | `.z-table` | Removes outer cell padding so the table aligns with surrounding content. |
| `.z-table-large` | `modifier` | `.z-table` | Larger cell padding. |
| `.z-table-link` | `utility` | `.z-table` | Cell utility: moves padding onto a block-level link filling the cell. |
| `.z-table-middle` | `modifier` | `.z-table` | Vertically centers cell content. |
| `.z-table-responsive` | `modifier` | `.z-table` | Below 48rem, rows stack into blocks and `td[data-label]` cells show their label inline. |
| `.z-table-responsive-compact` | `modifier` | `.z-table` | Narrower label column and tighter row padding in the responsive layout. |
| `.z-table-responsive-stack` | `modifier` | `.z-table` | Responsive variant that places each label above its value instead of beside it. |
| `.z-table-shrink` | `utility` | `.z-table` | Cell utility: collapses the column to its content width. |
| `.z-table-small` | `modifier` | `.z-table` | Smaller cell padding. |
| `.z-table-striped` | `modifier` | `.z-table` | Tinted background and borders on odd rows. |

## Notes

- In the responsive layout, give each body cell a `data-label` attribute with its column header text; it renders via `::before`.
- Mark a selected row with `z-active` for the info-tinted highlight.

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
