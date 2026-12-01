# PIN Input — Accessibility

> Part of the [PIN Input](https://next.0build.dev/docs/components/input-pin.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `description` | — | Visually hidden group description. |
| `host-inner` | `aria-labelledby="${this.groupId}-label ${this.groupId}-desc"`, `role="group"` | Group container: `role="group"` labeled by the label and description. |
| `input` | `aria-label="dynamic"` | Single-character field with a per-digit `aria-label`. |
| `label` | — | Visually hidden group label. |
| `wrapper` | `role="presentation"` | Fields wrapper: `role="presentation"`. |

> The group is labeled and described; each field announces its digit position, and completion is announced politely.

> Pasted codes are distributed across the fields.
