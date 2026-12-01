# Select — Accessibility

> Part of the [Select](https://next.0build.dev/docs/components/select.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-controls="${listboxId}"`, `aria-expanded="${this.$open}"`, `aria-haspopup="listbox"`, `aria-label="${this.getI18nText('button-label', this.defaultI18n)}"`, `role="combobox"` | Combobox trigger: `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`, labeled by `button-label`. |
| `button-text` | — | Selection text; no ARIA attributes. |
| `divider` | — | Group divider; no ARIA attributes. |
| `dropdown` | `aria-label="${this.getI18nText('button-label', this.defaultI18n)}"`, `role="dialog"` | Dropdown panel: `role="dialog"` labeled by `button-label`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `icon` | — | Trigger icon; no ARIA attributes. |
| `item` | `aria-disabled="${item.disabled ? 'true' : 'false'}"`, `aria-selected="${globalIndex === this.$focused ? 'true' : 'false'}"`, `role="option"` | Option row: `role="option"`, `aria-selected` for the focused option, `aria-disabled` for disabled options. |
| `item-check` | — | Selection check; no ARIA attributes. |
| `item-header` | `role="presentation"` | Group header: `role="presentation"`. |
| `item-icon` | — | Option icon; no ARIA attributes. |
| `item-link` | `aria-label="${item.text}"` | Option link labeled by the option text. |
| `item-subtitle` | — | Option subtitle; no ARIA attributes. |
| `item-text` | — | Option label; no ARIA attributes. |
| `item-wrapper` | — | Option row wrapper; no ARIA attributes. |
| `list` | `aria-label="${this.getI18nText('list-label', this.defaultI18n)}"`, `aria-multiselectable="${this.multiple}"`, `role="listbox"` | Option list: `role="listbox"` labeled by `list-label`, `aria-multiselectable` reflects `multiple`. |
| `search` | `role="search"` | Search region: `role="search"`. |
| `search-icon` | — | Search icon; no ARIA attributes. |
| `search-input` | `aria-label="${this.getI18nText('search-placeholder', this.defaultI18n)}"`, `role="searchbox"` | Search input: `role="searchbox"` labeled by `search-placeholder`. |

> Options come from the hidden `data-source` select (grouped optgroups supported); the trigger is a combobox pointing at the listbox.

> Search matches option text, value, and `data-keywords`.
