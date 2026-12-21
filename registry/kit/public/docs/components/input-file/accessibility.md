# File Input — Accessibility

> Part of the [File Input](https://0build.dev/docs/components/input-file.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `host-inner` | — | Wrapper; no ARIA attributes. |
| `native` | `aria-hidden="true"` | Hidden from assistive tech with `aria-hidden` and `tabindex="-1"`; the dropzone or browse button is the interactive control. |

> Use a real `<button type="button">` for `data-browse` and `data-remove`; remove buttons get an `aria-label` naming the file unless you set one.

> A dropzone without a browse button becomes a focusable `role="button"`; give it visible text or it is labeled by the `browse` i18n text.
