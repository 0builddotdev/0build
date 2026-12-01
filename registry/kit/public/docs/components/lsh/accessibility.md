# Theme Toggle — Accessibility

> Part of the [Theme Toggle](https://next.0build.dev/docs/components/lsh.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-label="${this.getAriaLabel()}"`, `aria-pressed="${this.isActive}"` | Toggle button with a composed `aria-label` (base label, value, active suffix — or the switch-to label in toggle mode) and `aria-pressed` reflecting the active state. |

> The button is a real `button` with `aria-pressed`; the label announces the current action in toggle mode.
