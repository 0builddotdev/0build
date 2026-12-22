# Date Range Input — Accessibility

> Part of the [Date Range Input](https://0build.dev/docs/components/input-date-range.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-expanded="${this.$open}"`, `aria-haspopup="dialog"`, `aria-label="${this.buttonLabel}"` | Trigger: `aria-haspopup="dialog"`, `aria-expanded`, labeled by `button-label`. |
| `button-text` | — | Formatted range text; no ARIA attributes. |
| `calendar` | — | Calendar range grid (inherits the calendar accessibility model). |
| `dropdown` | `aria-label="${this.getI18nText('dialog-label', this.defaultI18n)}"`, `role="dialog"` | Picker panel: `role="dialog"` labeled by `dialog-label`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `icon` | — | Trigger icon; no ARIA attributes. |

> The trigger label includes the selected range when one is set.

> Picking the end closes the dropdown and returns focus to the trigger; Escape closes it too.
