# Chart — Accessibility

> Part of the [Chart](https://next.0build.dev/docs/components/chart.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `chart` | — | Chart container; no static ARIA attributes. |
| `error` | `aria-live="assertive"`, `role="alert"` | Error alert: `role="alert"` with `aria-live`. |
| `host-inner` | `aria-label="${ariaLabel}"`, `role="img"` | Chart region labeled by `chart-label`. |
| `loading` | `aria-label="${message}"`, `aria-live="polite"`, `role="status"` | Loading status: `role="status"` with `aria-live` and the loading label. |

> Loading and error states are announced through live regions; the chart region itself is labeled.
