# Lightbox — Accessibility

> Part of the [Lightbox](https://next.0build.dev/docs/components/lightbox.md) reference.

| Part | Attributes | Description |
| --- | --- | --- |
| `actions` | — | Toolbar action group; no static ARIA attributes. |
| `caption` | — | Caption text; no static ARIA attributes. |
| `close` | `aria-label="${closeLabel}"` | Close button labeled by the close i18n text. |
| `counter` | `aria-live="polite"` | Item counter with `aria-live="polite"`. |
| `dotnav` | `role="tablist"` | Dot navigation with `role="tablist"`. |
| `footer` | — | Bottom chrome; no static ARIA attributes. |
| `items` | — | Slide deck; no static ARIA attributes (slides are labeled individually). |
| `next` | `aria-disabled="${atLast ? 'true' : 'false'}"`, `aria-label="${nextLabel}"` | Next arrow labeled by the next i18n text; `aria-disabled` at the last item when `finite`. |
| `overlay` | `aria-label="${this.ariaLabelText \|\| 'Media viewer'}"`, `aria-modal="true"`, `role="dialog"` | Viewer overlay: `role="dialog"`, `aria-modal="true"`, labeled by `aria-label` (default `Media viewer`). |
| `prev` | `aria-disabled="${atFirst ? 'true' : 'false'}"`, `aria-label="${prevLabel}"` | Previous arrow labeled by the previous i18n text; `aria-disabled` at the first item when `finite`. |
| `thumbnav` | `role="tablist"` | Thumbnail navigation with `role="tablist"`. |
| `toolbar` | — | Top toolbar; no static ARIA attributes. |
| `zoom` | `aria-label="${zoomLabel}"`, `aria-pressed="${this.isZoomed ? 'true' : 'false'}"` | Zoom toggle labeled by the zoomIn/zoomOut i18n text; `aria-pressed` reflects the zoom state. |

> Triggers are kept button-accessible and linked to the viewer; slides are labeled with the `slideLabel` template.

> The viewer renders into a portal appended to `document.body`; the host stays in place as the trigger container.
