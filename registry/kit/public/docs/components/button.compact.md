# Button (`.z-button`)

> Styled button classes with color schemes, outline/ghost/text variants, four sizes, and icon-only and grouped layouts.

- **Kind:** css
- **Category:** general

## Examples

### Color Schemes

Add `z-button` to any button or link, then pick a scheme: `z-button-default`, `z-button-primary`, `z-button-secondary`, `z-button-success`, `z-button-danger`, `z-button-warning`, or `z-button-info`.

```html
<button type="button" class="z-button z-button-default">Default</button>
<button type="button" class="z-button z-button-primary">Primary</button>
<button type="button" class="z-button z-button-secondary">Secondary</button>
<button type="button" class="z-button z-button-success">Success</button>
<button type="button" class="z-button z-button-danger">Danger</button>
<button type="button" class="z-button z-button-warning">Warning</button>
<button type="button" class="z-button z-button-info">Info</button>
```

> **Note:** Buttons are plain elements styled by class — there is no custom element or JavaScript API.

### Outline, Ghost & Text

`z-button-outline` keeps the border and text but drops the background; it combines with any color scheme. `z-button-ghost` removes background, border, and shadow until hover. `z-button-text` renders an inline text button with an animated underline.

```html
<button type="button" class="z-button z-button-outline z-button-primary">Outline primary</button>
<button type="button" class="z-button z-button-outline z-button-secondary">Outline secondary</button>
<button type="button" class="z-button z-button-outline z-button-danger">Outline danger</button>
<button type="button" class="z-button z-button-ghost">Ghost</button>
<button type="button" class="z-button z-button-text">Text button</button>
```

### Sizes & Icon Buttons

Size modifiers scale height and padding: `z-button-xsmall`, `z-button-small`, `z-button-medium`, `z-button-large`. Add `z-button-icon` for a square icon-only button, and always give it an `aria-label`.

```html
<button type="button" class="z-button z-button-primary z-button-xsmall">XSmall</button>
<button type="button" class="z-button z-button-primary z-button-small">Small</button>
<button type="button" class="z-button z-button-primary z-button-medium">Medium</button>
<button type="button" class="z-button z-button-primary z-button-large">Large</button>
<button type="button" class="z-button z-button-secondary z-button-icon z-button-small" aria-label="Search">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7"></circle>
    <path d="m20 20-3.5-3.5"></path>
  </svg>
</button>
```

> **Tip:** The xsmall and small sizes also switch to the small global font size.

### Button Group

Wrap buttons in `z-button-group` to merge them into one segmented control: shared radius and shadow, collapsed borders between segments. Mark the active segment with `z-active`.

```html
<div class="z-button-group">
  <button type="button" class="z-button z-button-secondary">Day</button>
  <button type="button" class="z-button z-button-secondary z-active">Week</button>
  <button type="button" class="z-button z-button-secondary">Month</button>
</div>
```

## Reference inventories

- [CSS Variables (19)](https://0build.dev/docs/components/button/css-vars.md)
- [CSS Classes (17)](https://0build.dev/docs/components/button/css-classes.md)

## Notes

- Buttons are plain elements styled by class; there is no custom element or JavaScript API.
- Size classes adjust the interactive height and padding multipliers; xsmall and small also switch to the small global font size.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
