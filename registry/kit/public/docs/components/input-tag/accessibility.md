# Tag Input — Accessibility

> Part of the [Tag Input](https://next.0build.dev/docs/components/input-tag.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `error` | `aria-live="polite"`, `role="alert"` | Validation message: `role="alert"` with `aria-live="polite"`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `input` | `aria-describedby="${this.$error ? 'tag-error' : ''}"`, `aria-invalid="${!!this.$error}"`, `aria-label="${inputLabel}"`, `role="textbox"` | Text input: `role="textbox"` labeled by `input-label`, `aria-invalid` and `aria-describedby` point at the error while invalid. |
| `tag` | `role="listitem"` | Tag chip: `role="listitem"`. |
| `tag-list` | `aria-label="${tagListLabel}"`, `role="list"` | Tag list: `role="list"` labeled by `tag-list-label`. |
| `tag-remove` | `aria-label="${removeLabel}: ${tag}"` | Remove button labeled `remove-label: <tag>`. |
| `tag-text` | `aria-label="${editLabel}: ${tag}"`, `role="button"` | Tag label: `role="button"` labeled `edit-label: <tag>`. |
| `wrapper` | — | Tag field wrapper; no ARIA attributes. |

> Validation errors are announced through the alert region and linked to the input with `aria-describedby`.

> The value submits through hidden inputs named `name[]`.
