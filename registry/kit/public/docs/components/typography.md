# Typography (`.z-h1`)

> Headings, hero sizes, heading styles, paragraphs, blockquotes, inline code, keyboard keys, and lead, meta and background text.

- **Kind:** css
- **Category:** general

## Examples

### Headings

Add one of the `.z-h1` to `.z-h6` classes to size and style a heading. They usually go on heading elements but work on any element, like a `<div>`.

```html
<div class="z-h1">h1</div>
<div class="z-h2 mt" style="--mt: 4">h2</div>
<div class="z-h3 mt" style="--mt: 4">h3</div>
<div class="z-h4 mt" style="--mt: 4">h4</div>
<div class="z-h5 mt" style="--mt: 4">h5</div>
<div class="z-h6 mt" style="--mt: 4">h6</div>
```

### Hero

Add one of the `.z-hero-*` classes for a prominent message in a very large font size.

```html
<h1 class="z-hero-small">Small</h1>
<h1 class="z-hero-medium mt" style="--mt: 4">Medium</h1>
<h1 class="z-hero-large mt" style="--mt: 4">Large</h1>
<h1 class="z-hero-xlarge mt" style="--mt: 4">XL</h1>
<h1 class="z-hero-2xlarge mt" style="--mt: 4">2XL</h1>
<h1 class="z-hero-3xlarge mt" style="--mt: 4">3XL</h1>
```

### Heading styles

Combine a heading with `.z-heading-divider`, `.z-heading-line` or `.z-heading-bullet`. `.z-heading-line` draws its lines around a child element, so wrap the text in a `<span>`.

```html
<div class="z-hero-small z-heading-divider">Divider</div>
<div class="z-hero-small z-heading-line mt" style="--mt: 4">
  <span>Line</span>
</div>
<div class="z-hero-small z-heading-line mt text-center" style="--mt: 4">
  <span>Line</span>
</div>
<div class="z-hero-small z-heading-bullet mt" style="--mt: 4">Bullet</div>
```

### Paragraph

Add `.z-paragraph` to a `<p>` element. Consecutive paragraphs are spaced one line apart.

```html
<p class="z-paragraph">
  Ship the smallest change that proves the idea, then let real usage decide
  what to build next.
</p>
<p class="z-paragraph">
  Every extra option is a promise to maintain it, so add one only when the
  default stops working.
</p>
```

### Blockquote

Add `.z-blockquote` to a `<blockquote>` element.

```html
<blockquote class="z-blockquote">
  "Make it work, make it right, make it fast."
</blockquote>
```

### Inline code and keys

Use `.z-codespan` for inline code and `.z-kbd` for keyboard keys.

```html
<p class="z-paragraph">
  Install with <code class="z-codespan">npm i 0build</code>, then press
  <kbd class="z-kbd">Ctrl</kbd> <kbd class="z-kbd">K</kbd> to search.
</p>
```

### Text

Use `.z-text-lead` for introductions and article subtitles, and `.z-text-meta` for metadata such as dates and authors.

```html
<p class="z-text-lead">A larger, muted introduction to the article.</p>
<p class="z-text-meta mt" style="--mt: 2">Written on 12 December 2026</p>
```

### Text background

Add `.z-text-background` to a `<span>` inside the text element to clip a gradient or image to the text. Set `background-image` or `--z-text-background-image` to change it.

```html
<div class="z-hero-large">
  <span
    class="z-text-background"
    style="--z-text-background-image: linear-gradient(90deg, #e4e405 0%, #f01ebb 100%)"
  >
    Gradient
  </span>
</div>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-global-font-family-mono` | `var(--font-family-mono)` | `.z-codespan` | `font-family` | Mono font used by `.z-codespan` and `.z-kbd`; falls back to `--font-family-mono`. |
| `--z-text-background-bg` | `#1e87f0` | `.z-text-background` | `background-color` | Fallback text color when no background image is set. |
| `--z-text-background-image` | `linear-gradient(90deg, #1e87f0 0%, #411ef0 100%)` | `.z-text-background` | `background-image` | Gradient or image clipped to the text. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-blockquote` | `root` | `.z-blockquote` | Italic quotation with a leading border. |
| `.z-codespan` | `root` | `.z-codespan` | Inline code in the mono font on a muted background. |
| `.z-h1` | `root` | `.z-h1` | h1 heading on the 1.25 modular scale (3.052×). |
| `.z-h2` | `root` | `.z-h2` | h2 heading (2.441×). |
| `.z-h3` | `root` | `.z-h3` | h3 heading (1.953×). |
| `.z-h4` | `root` | `.z-h4` | h4 heading (1.563×). |
| `.z-h5` | `root` | `.z-h5` | h5 heading (1.25×). |
| `.z-h6` | `root` | `.z-h6` | h6 heading at the base font size. |
| `.z-heading-bullet` | `modifier` | `.z-heading-bullet` | Adds a vertical bar before the heading text. |
| `.z-heading-divider` | `modifier` | `.z-heading-divider` | Adds a bottom rule under a heading. |
| `.z-heading-line` | `modifier` | `.z-heading-line` | Draws a vertically centered line on both sides of the heading's child element. |
| `.z-hero-2xlarge` | `root` | `.z-hero-2xlarge` | 2XL hero heading (5.96×). |
| `.z-hero-3xlarge` | `root` | `.z-hero-3xlarge` | 3XL hero heading (7.451×). |
| `.z-hero-large` | `root` | `.z-hero-large` | Large hero heading (3.815×). |
| `.z-hero-medium` | `root` | `.z-hero-medium` | Medium hero heading (3.052×). |
| `.z-hero-small` | `root` | `.z-hero-small` | Small hero heading for prominent display text (2.441×). |
| `.z-hero-xlarge` | `root` | `.z-hero-xlarge` | Extra-large hero heading (4.768×). |
| `.z-kbd` | `root` | `.z-kbd` | Keyboard key hint, e.g. a shortcut. |
| `.z-paragraph` | `root` | `.z-paragraph` | Body paragraph at the global font size; adds top spacing when it follows another element. |
| `.z-text-background` | `root` | `.z-text-background` | Clips a background color or gradient to the text. Use on a `span` inside the text element. |
| `.z-text-lead` | `root` | `.z-text-lead` | Larger muted text for introductions and article subtitles. |
| `.z-text-meta` | `root` | `.z-text-meta` | Small muted text for metadata such as dates and authors. |

## Guides

- [Introduction](https://0build.dev/docs/guides/introduction.md)
- [Theming](https://0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
- [Utilities](https://0build.dev/docs/guides/utilities.md)
- [Runtime](https://0build.dev/docs/guides/runtime.md)
- [Gradients](https://0build.dev/docs/guides/gradients.md)
- [Tailwind CSS](https://0build.dev/docs/guides/tailwind.md)
