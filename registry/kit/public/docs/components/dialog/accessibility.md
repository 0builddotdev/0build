# Dialog — Accessibility

> Part of the [Dialog](https://next.0build.dev/docs/components/dialog.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `dialog` | `aria-label="${ifDefined(aria.ariaLabel)}"`, `aria-labelledby="${ifDefined(aria.labelledBy)}"`, `aria-modal="true"`, `role="${aria.role}"` | Dialog panel: `aria-modal="true"` with the configured `dialog`/`alertdialog` role, named via `aria-label` or `aria-labelledby`. |
| `overlay` | — | Backdrop wrapper; no ARIA attributes of its own. |

> The panel is `aria-modal="true"` with the configured `dialog`/`alertdialog` role; focus moves into the panel on open and back to the opener on close.

> Structure panel content with `.z-modal-header`, `.z-modal-body`, and `.z-modal-footer`; give the dialog an accessible name via `aria-label` or `aria-labelledby`.
