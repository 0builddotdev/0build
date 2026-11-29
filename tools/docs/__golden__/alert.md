# Alert (`.z-alert`)

> Dismissible inline message with status variants, styled by CSS and dismissed by the shared close system.

- **Kind:** css
- **Category:** feedback

## Examples

### Dismissible Alert

Put `data-close` on a button inside the alert; an empty value dismisses the nearest alert ancestor. The essentials bundle installs the document-level listener, so no component markup or initialization is needed.

```html
<div class="z-alert" id="alert-basic">
  <strong>Heads up.</strong> Your trial ends in 3 days.
  <button type="button" class="z-alert-close" data-close aria-label="Dismiss">✕</button>
</div>
```

`z-alert:before-hide` is cancelable — `preventDefault()` keeps the alert. `z-alert:hide` fires once dismissal is confirmed. Both carry `target` and `trigger` in `event.detail`.

> **Note:** The output line and its listener are marked `data-docs-only`: they appear in the preview but are stripped from Copy, Markdown, and Playground output.

### Status Variants

Add a status class next to `z-alert` to re-tint the background, border, and text. Unclassed links inside an alert are underlined automatically.

```html
<div class="display-grid gap-2">
  <div class="z-alert z-alert-success">Payment received. <a href="#variants-note">View receipt</a></div>
  <div class="z-alert z-alert-info">A new version is available.</div>
  <div class="z-alert z-alert-warning">Your storage is almost full.</div>
  <div class="z-alert z-alert-danger">
    Connection lost. Retrying…
    <button type="button" class="z-alert-close" data-close aria-label="Dismiss">✕</button>
  </div>
</div>
<p id="variants-note">The receipt link above is underlined by the alert's unclassed-link rule.</p>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-alert-bg` | `var(--z-muted)` | `.z-alert` | `background-color` | Background base color, mixed with transparency using `--z-alert-bg-o`. |
| `--z-alert-bg-o` | `4%` | `.z-alert` | `background-color` | Background opacity percentage used in the background color mix. |
| `--z-alert-border` | `var(--z-border)` | `.z-alert` | `border-color` | Border base color, mixed with transparency using `--z-alert-border-o`. |
| `--z-alert-border-o` | `var(--z-border-o)` | `.z-alert` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-alert-color` | `var(--z-muted-f)` | `.z-alert` | `color` | Text base color, mixed with transparency using `--z-alert-color-o`. |
| `--z-alert-color-o` | `100%` | `.z-alert` | `color` | Text opacity percentage used in the text color mix. |
| `--z-alert-radius` | `var(--z-global-radius)` | `.z-alert` | `border-radius` | Corner radius of the alert box. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-alert:before-hide` | ✓ | `{ target: HTMLElement; trigger: HTMLElement \| null }` | Fires on the alert before it is dismissed. Cancelable: `preventDefault()` keeps the alert in the page. Detail carries `target` (the alert) and `trigger` (the clicked close element, or `null`). |
| `z-alert:hide` | — | `{ target: HTMLElement; trigger: HTMLElement \| null }` | Fires on the alert after dismissal is confirmed, before it is removed. Detail carries `target` and `trigger`. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-close` | — | `external-trigger` | `trigger` | Dismisses through the shared close system. An empty value closes the nearest `.z-alert` or `[data-dismissible]` ancestor of the trigger; a selector or `#id` value closes that target. Object syntax accepts `target`, `animation` (`false` to remove instantly), and `duration` in milliseconds (default 150). |
| `data-dismissible` | — | `host` | `marker` | Marks an element as dismissible without the `.z-alert` class; the close system's ancestor search matches `.z-alert, [data-dismissible]`. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-alert` | `root` | `.z-alert` | Root class of the alert box: a padded, bordered, rounded container with a tinted background. |
| `.z-alert-close` | `element` | `.z-alert` | Close affordance positioned in the top inline-end corner; put `data-close` on the button or link that uses it. |
| `.z-alert-danger` | `modifier` | `.z-alert` | Danger variant: re-tints background, border, and text with the danger color. |
| `.z-alert-info` | `modifier` | `.z-alert` | Info variant: re-tints background, border, and text with the info color. |
| `.z-alert-success` | `modifier` | `.z-alert` | Success variant: re-tints background, border, and text with the success color. |
| `.z-alert-warning` | `modifier` | `.z-alert` | Warning variant: re-tints background, border, and text with the warning color. |

## Accessibility

> While a timed dismissal runs the alert is set `inert`, removing it from the tab order and accessibility tree before it is removed from the DOM.

## Notes

- Alerts have no component class: dismissal is driven by the shared close singleton (`singletons/close.ts`) through the document-level toggle delegate installed by the essentials bundle.
- Dismissal plays the `z-closing` transition (default 150 ms) and removes the alert when it ends; `animation: false` or `duration: 0` in the `data-close` value removes it instantly.
- Unclassed links inside an alert are underlined and medium-weight so they stand out against the tinted background.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Toast](https://0build.dev/docs/components/toast.md)
