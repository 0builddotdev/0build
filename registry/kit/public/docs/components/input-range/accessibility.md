# Range Slider — Accessibility

> Part of the [Range Slider](https://next.0build.dev/docs/components/input-range.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `fill` | — | Fill element; no ARIA attributes. |
| `host-inner` | `aria-label="${ariaLabel}"`, `role="group"` | Slider group: `role="group"` labeled by `aria-label`. |
| `knob` | `aria-disabled="${this.disabled}"`, `aria-label="${this.getKnobAriaLabel(type)}"`, `aria-valuemax="${max}"`, `aria-valuemin="${min}"`, `aria-valuenow="${value}"`, `aria-valuetext="${this.getAriaValueText(value)}"`, `role="slider"` | Knob: `role="slider"` with `aria-valuemin`/`aria-valuemax`/`aria-valuenow`/`aria-valuetext`, labeled per knob, `aria-disabled` when disabled. |
| `label` | — | Value label; no ARIA attributes. |
| `runnable` | — | Track area; no ARIA attributes. |

> Each knob is a slider with live value text; in range mode the group text announces `low` to `high`.

> The value submits through the hidden form input(s).
