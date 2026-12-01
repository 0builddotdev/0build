# Rich Text Editor — Accessibility

> Part of the [Rich Text Editor](https://next.0build.dev/docs/components/rte.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `body` | — | Editor body; no static ARIA attributes. |
| `button` | `aria-label="${label}"`, `aria-pressed="${isActive ? 'true' : 'false'}"` | Toolbar button labeled by its tooltip text, `aria-pressed` reflects the active mark/node. |
| `footer` | `aria-atomic="true"`, `aria-live="polite"` | Word counter: `aria-live` with `aria-atomic` for polite updates. |
| `header` | — | Header region; no ARIA attributes. |
| `host-inner` | — | Editor root; no static ARIA attributes. |
| `toolbar` | `aria-label="${this.getI18nText('aria-toolbar', this.defaultI18n)}"`, `role="toolbar"` | Toolbar: `role="toolbar"` labeled by `aria-toolbar`. |
| `toolbar-group` | `role="group"` | Button group: `role="group"`. |

> Toolbar buttons expose their state with `aria-pressed`; the word counter updates politely.

> The HTML value submits through the hidden form input.
