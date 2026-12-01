# Date Input — Accessibility

> Part of the [Date Input](https://next.0build.dev/docs/components/input-date.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-expanded="${this.$open}"`, `aria-haspopup="dialog"`, `aria-label="${this.buttonLabel}"` | Trigger: `aria-haspopup="dialog"`, `aria-expanded`, labeled by `button-label`. |
| `button-text` | — | Formatted date text; no ARIA attributes. |
| `calendar` | — | Calendar grid (inherits the calendar accessibility model). |
| `dropdown` | `aria-label="${ariaLabel}"`, `role="dialog"` | Picker panel: `role="dialog"` labeled by `dialog-label`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `icon` | — | Trigger icon; no ARIA attributes. |
| `time` | — | Time input; no static ARIA attributes. |
| `time-wrapper` | — | Time section; no ARIA attributes. |

> The calendar inside the dropdown keeps the full calendar keyboard model (arrows, PageUp/PageDown, Home/End).

> The submitted value is ISO (`YYYY-MM-DD`, with time when enabled); only the display is formatted.
