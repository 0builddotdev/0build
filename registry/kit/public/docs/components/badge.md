# Badge (`.z-badge`)

> Small pill for counts and short statuses with four semantic color schemes.

- **Kind:** css
- **Category:** general

## Examples

### Counts & Statuses

Add `z-badge` to an inline element. Badges size themselves to their content with a minimum width, so single digits stay circular.

```html
<span class="z-badge">4</span>
<span class="z-badge">12</span>
<span class="z-badge">99+</span>
<span class="z-badge">New</span>
```

### Semantic Schemes

Semantic schemes tint the background and border while keeping the text in the scheme color: `z-badge-danger`, `z-badge-warning`, `z-badge-info`, `z-badge-success`.

```html
<span class="z-badge z-badge-danger">Failed</span>
<span class="z-badge z-badge-warning">Pending</span>
<span class="z-badge z-badge-info">Beta</span>
<span class="z-badge z-badge-success">Active</span>
```

> **Note:** For solid-filled pills use the label component instead.

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-badge-bg` | `var(--z-bg)` | `.z-badge` | `background-color` | Background color of the badge. |
| `--z-badge-bg-o` | `100%` | `.z-badge` | `background-color` | Opacity applied to the background color. |
| `--z-badge-border` | `var(--z-border)` | `.z-badge` | `border-color` | Border color. |
| `--z-badge-border-o` | `var(--z-border-o)` | `.z-badge` | `border-color` | Opacity applied to the border color. |
| `--z-badge-color` | `var(--z-bg-f)` | `.z-badge` | `color` | Text color. |
| `--z-badge-color-o` | `100%` | `.z-badge` | `color` | Opacity applied to the text color. |
| `--z-badge-shadow` | `var(--z-global-shadow)` | `.z-badge` | `box-shadow` | Box shadow; falls back to the global shadow. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-badge` | `root` | `.z-badge` | Inline pill for counts and short statuses. |
| `.z-badge-danger` | `modifier` | `.z-badge` | Danger color scheme with a faint tinted background. |
| `.z-badge-info` | `modifier` | `.z-badge` | Info color scheme with a faint tinted background. |
| `.z-badge-success` | `modifier` | `.z-badge` | Success color scheme with a faint tinted background. |
| `.z-badge-warning` | `modifier` | `.z-badge` | Warning color scheme with a faint tinted background. |

## Notes

- Hovering fades the badge to 80% opacity with a short background transition.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
