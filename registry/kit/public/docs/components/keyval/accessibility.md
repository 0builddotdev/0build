# Key-Value Editor — Accessibility

> Part of the [Key-Value Editor](https://next.0build.dev/docs/components/keyval.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `actions` | `aria-label="${actionsLabel}"`, `role="group"` | Actions group: `role="group"` labeled by `actions-label`. |
| `add-button` | `aria-label="${addRowLabel}"` | Add button labeled by `add-row-label`. |
| `add-cell` | `role="cell"` | Add cell: `role="cell"`. |
| `add-row` | `role="row"` | Add row: `role="row"`. |
| `add-wrapper` | — | Add-row wrapper; no ARIA attributes. |
| `data-actions` | `role="cell"` | Actions cell: `role="cell"`. |
| `data-key` | `role="cell"` | Key cell: `role="cell"`. |
| `data-value` | `role="cell"` | Value cell: `role="cell"`. |
| `header-actions` | `role="columnheader"` | Actions header: `role="columnheader"`. |
| `header-key` | `role="columnheader"` | Key header: `role="columnheader"`. |
| `header-row` | `role="row"` | Header row: `role="row"`. |
| `header-value` | `role="columnheader"` | Value header: `role="columnheader"`. |
| `host-inner` | — | Editor root; no static ARIA attributes. |
| `key-input` | `aria-label="${keyLabel}"` | Key input labeled by `key-label`. |
| `random-button` | `aria-label="${randomLabel}"` | Random-value button labeled by `generate-random-label`. |
| `remove-button` | `aria-label="${removeLabel}"` | Remove button labeled by `remove-row-label`. |
| `row` | `role="row"` | Data row: `role="row"`. |
| `table` | `aria-label="${tableLabel}"`, `role="table"` | Table: `role="table"` labeled by `table-label`. |
| `toggle-button` | `aria-label="${toggleLabel}"`, `aria-pressed="${isVisible ? 'true' : 'false'}"` | Visibility toggle labeled by `toggle-visibility-label`, `aria-pressed` reflects visibility. |
| `value-input` | `aria-label="${valueLabel}"` | Value input labeled by `value-label`. |
| `value-textarea` | `aria-label="${valueLabel}"` | Value textarea labeled by `value-label`. |
| `value-wrapper` | — | Value wrapper; no ARIA attributes. |

> The editor is a labeled ARIA table; every input and action button carries an i18n-backed label.
