# Drawer — Accessibility

> Part of the [Drawer](https://next.0build.dev/docs/components/drawer.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `content` | — | Scrollable content region; no ARIA attributes. |
| `drawer` | `aria-label="${ifDefined(aria.ariaLabel)}"`, `aria-labelledby="${ifDefined(aria.labelledBy)}"`, `aria-modal="true"`, `role="${aria.role}"` | Sliding panel: `aria-modal="true"` with the configured `dialog`/`alertdialog` role, named via `aria-label` or `aria-labelledby`. |
| `handle` | `aria-hidden="true"` | Drag-handle hit area, `aria-hidden="true"` (decorative; the panel itself is draggable). |
| `handle-bar` | — | Visual handle pill; no ARIA attributes. |
| `overlay` | — | Backdrop wrapper; no ARIA attributes of its own. |

> Shares the dialog accessibility model: modal panel with the configured role, focus moved in on open and restored to the opener on close.

> Swipe dismissal ignores interactive content and scrollable regions that can still scroll toward the dismiss direction.
