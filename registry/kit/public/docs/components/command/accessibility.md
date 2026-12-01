# Command — Accessibility

> Part of the [Command](https://next.0build.dev/docs/components/command.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `dialog` | `aria-label="${this.getI18nText('dialog-label', this.defaultI18n)}"`, `aria-modal="true"`, `role="dialog"` | Modal dialog container (`aria-modal`), labelled by `dialog-label`. |
| `divider` | — | Separator between the search field and the results. |
| `empty` | `aria-live="polite"`, `role="status"` | Status region announcing the empty message (`aria-live="polite"`). |
| `footer` | — | Hint bar container. |
| `footer-close` | `aria-label="${closeLabel}"` | Close button labelled by `close-label`. |
| `footer-group` | — | Navigation hint group. |
| `footer-item` | — | Single navigation hint. |
| `item` | `aria-disabled="${item.disabled ? 'true' : 'false'}"`, `aria-selected="${isFocused ? 'true' : 'false'}"`, `role="option"` | Command option; `aria-selected` tracks focus and `aria-disabled` marks unavailable commands. |
| `item-content` | — | Text column wrapper. |
| `item-header` | `role="presentation"` | Group header (`role="presentation"`). |
| `item-icon` | — | Command icon wrapper. |
| `item-link` | `aria-label="${item.text}"` | Link labelled by the command text. |
| `item-shortcut` | — | Keycap hint wrapper. |
| `item-subtitle` | — | Description text. |
| `item-text` | — | Command label text. |
| `item-wrapper` | — | Layout wrapper for icon and text. |
| `list` | `aria-activedescendant="${activeDescendant ?? ''}"`, `aria-label="${this.getI18nText('list-label', this.defaultI18n)}"`, `role="listbox"` | Listbox of commands; the active option is announced via `aria-activedescendant`. |
| `overlay` | — | Overlay wrapper. |
| `panel` | — | Panel wrapper. |
| `search` | `role="search"` | Search landmark (`role="search"`). |
| `search-icon` | — | Search icon wrapper. |
| `search-input` | `aria-autocomplete="list"`, `aria-controls="${this.listboxId}"`, `aria-expanded="${this.$open ? 'true' : 'false'}"`, `aria-label="${searchPlaceholder}"`, `role="combobox"` | Combobox controlling the listbox; `aria-expanded` tracks the open state. |
| `separator` | `role="separator"` | Group separator (`role="separator"`). |

> Disabled commands receive `aria-disabled="true"` and are skipped by arrow-key navigation.

> Focus moves to the search input on open; the listbox tracks the active option with `aria-activedescendant`.
