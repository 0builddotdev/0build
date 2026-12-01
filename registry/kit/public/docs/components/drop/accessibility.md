# Drop — Accessibility

> Part of the [Drop](https://next.0build.dev/docs/components/drop.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `drop` | — | Floating panel; no static ARIA attributes (the trigger carries the expanded state). |

> Register as an active drop so the shared toggle system can manage Esc/outside clicks and stacking above open modals.

> Give the trigger `aria-expanded`/`aria-controls` as appropriate; nav items in a dropdown receive `aria-selected` styling.
