# Table (`.z-table`)

> Table styling with divider, striped, hover, and size variants plus a responsive label layout.

- **Kind:** css
- **Category:** data

## Examples

### Basic Table

Add `z-table` to a native `<table>`. Headers, caption, and footer get their own typography; cells share `--z-table-cell-padding`.

```html
<table class="z-table">
  <caption>
    Team roster
  </caption>
  <thead>
    <tr>
      <th>Name</th>
      <th>Role</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ada</td>
      <td>Engineer</td>
      <td>Active</td>
    </tr>
    <tr>
      <td>Grace</td>
      <td>Admiral</td>
      <td>Active</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="3">2 members</td>
    </tr>
  </tfoot>
</table>
```

### Divider, Striped, Hover & Sizes

Combine modifiers on the table: `z-table-divider`, `z-table-striped`, `z-table-hover`, `z-table-middle`, `z-table-justify`, and the `z-table-small` / `z-table-large` padding sizes. Mark a selected row with `z-active`.

```html
<table class="z-table z-table-divider z-table-striped z-table-hover z-table-small">
  <thead>
    <tr>
      <th class="z-table-expand">Plan</th>
      <th class="z-table-shrink">Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Starter</td>
      <td>$9</td>
    </tr>
    <tr class="z-active">
      <td>Pro</td>
      <td>$29</td>
    </tr>
    <tr>
      <td>Team</td>
      <td>$99</td>
    </tr>
  </tbody>
</table>
```

> **Tip:** Use `z-table-shrink` on a cell to collapse its column and `z-table-expand` to claim the remaining width.

### Responsive Labels

Add `z-table-responsive` and give every body cell a `data-label` with its column header. Below 48rem the header hides and each cell shows its label beside the value. `z-table-responsive-compact` tightens the layout; `z-table-responsive-stack` puts labels above values.

```html
<table class="z-table z-table-responsive">
  <thead>
    <tr>
      <th>Invoice</th>
      <th>Date</th>
      <th>Amount</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="Invoice">#1024</td>
      <td data-label="Date">2026-11-01</td>
      <td data-label="Amount">$120</td>
    </tr>
    <tr>
      <td data-label="Invoice">#1025</td>
      <td data-label="Date">2026-11-15</td>
      <td data-label="Amount">$80</td>
    </tr>
  </tbody>
</table>
```

> **Tip:** Drag the preview width across the 48rem breakpoint to see the layout switch.

## Reference inventories

- [CSS Variables (24)](https://0build.dev/docs/components/table/css-vars.md)
- [CSS Classes (14)](https://0build.dev/docs/components/table/css-classes.md)

## Notes

- In the responsive layout, give each body cell a `data-label` attribute with its column header text; it renders via `::before`.
- Mark a selected row with `z-active` for the info-tinted highlight.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
