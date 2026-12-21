# Number Input — Accessibility

> Part of the [Number Input](https://0build.dev/docs/components/input-number.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `decrement` | `aria-label="${this.getI18nText('decrement', this.defaultI18n)}"` | Decrement button labeled by the `decrement` i18n text; disabled at the minimum; out of the tab order. |
| `host-inner` | — | Field root; no ARIA attributes. |
| `increment` | `aria-label="${this.getI18nText('increment', this.defaultI18n)}"` | Increment button labeled by the `increment` i18n text; disabled at the maximum; out of the tab order. |
| `input` | `aria-label="${this['aria-label'] \|\| nothing}"`, `aria-required="${this.required}"`, `aria-valuemax="${this.hasMax ? this.max! : nothing}"`, `aria-valuemin="${this.hasMin ? this.min! : nothing}"`, `aria-valuenow="${n ?? nothing}"`, `role="spinbutton"` | Text field: `role="spinbutton"` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` (omitted when unset), `aria-required`, and the `aria-label` attribute. |

> The field is the only tab stop; the buttons are pointer conveniences and use `tabindex="-1"`.

> Each button disables itself when its bound is reached.
