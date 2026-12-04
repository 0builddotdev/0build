# Button (`.z-button`)

> Styled button classes with color schemes, outline/ghost/text variants, four sizes, and icon-only and grouped layouts.

- **Kind:** css
- **Category:** general

## Examples

### Usage

To apply this component, add the `.z-button` class and a modifier such as `.z-button-default` to an `<a>` or `<button>` element. Add the `disabled` attribute to a `<button>` element to disable the button.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <a class="z-button z-button-default" href="#">Link</a>
  <button class="z-button z-button-default">Button</button>
  <button class="z-button z-button-default" disabled>Disabled</button>
</div>
```

### Style modifiers

There are several style modifiers available. Just add one of the following classes to apply a different look.

```html
<div class="display-flex flex-wrap items-center gap" style="--gap: 2">
  <button class="z-button z-button-default">Default</button>
  <button class="z-button z-button-ghost">Ghost</button>
  <button class="z-button z-button-primary">Primary</button>
  <button class="z-button z-button-secondary">Secondary</button>
  <button class="z-button z-button-success">Success</button>
  <button class="z-button z-button-warning">Warning</button>
  <button class="z-button z-button-info">Info</button>
  <button class="z-button z-button-danger">Danger</button>
  <button class="z-button z-button-text">Text</button>
</div>
```

### Customization

You can use CSS variables to customize this component in any way you prefer.

```html
<div class="gap display-flex flex-wrap items-center" style="--gap: 2">
  <button
    class="z-button"
    style="
      --z-button-bg: var(--color-purple-500);
      --z-button-color: white;
      --z-button-border: var(--color-purple-500);
      --z-button-hover-bg: var(--color-purple-600);
      --z-button-hover-bg-o: 100%;
      --z-button-hover-color: white;
    "
  >
    Custom Purple
  </button>
  <button
    class="z-button"
    style="
      --z-button-bg: var(--color-teal-500);
      --z-button-color: white;
      --z-button-border: var(--color-teal-500);
      --z-button-hover-bg: var(--color-teal-600);
      --z-button-hover-bg-o: 100%;
      --z-button-hover-color: white;
    "
  >
    Custom Teal
  </button>
  <button
    class="z-button"
    style="
      --z-button-bg: var(--color-pink-500);
      --z-button-color: white;
      --z-button-border: var(--color-pink-500);
      --z-button-hover-bg: var(--color-pink-600);
      --z-button-hover-bg-o: 100%;
      --z-button-hover-color: white;
    "
  >
    Custom Pink
  </button>
</div>
```

### Size modifiers

There are several size modifiers available. Just add one of the following classes to make the button smaller or larger.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <button class="z-button z-button-default z-button-xsmall">xs</button>
  <button class="z-button z-button-primary z-button-xsmall">xs</button>
  <button class="z-button z-button-secondary z-button-xsmall">xs</button>
</div>

<div class="mt display-flex flex-wrap gap" style="--mt: 4; --gap: 2">
  <button class="z-button z-button-default z-button-small">sm</button>
  <button class="z-button z-button-primary z-button-small">sm</button>
  <button class="z-button z-button-secondary z-button-small">sm</button>
</div>

<div class="mt display-flex flex-wrap gap" style="--mt: 4; --gap: 2">
  <button class="z-button z-button-default">md</button>
  <button class="z-button z-button-primary">md</button>
  <button class="z-button z-button-secondary">md</button>
</div>

<div class="mt display-flex flex-wrap gap" style="--mt: 4; --gap: 2">
  <button class="z-button z-button-default z-button-large">lg</button>
  <button class="z-button z-button-primary z-button-large">lg</button>
  <button class="z-button z-button-secondary z-button-large">lg</button>
</div>
```

### Width modifiers

You can use utility classes alongside button classes and the it will follow its width.

```html
<div class="display-flex flex-col gap" style="--gap: 2">
  <button class="z-button z-button-default w" style="--w: 40">w-40</button>
  <button class="z-button z-button-primary w" style="--w: 44">w-44</button>
  <button class="z-button z-button-secondary w" style="--w: 48">w-48</button>
  <button class="z-button z-button-danger w" style="--w: 52">w-52</button>
  <button class="z-button z-button-destructive w-full">w-full</button>
</div>
```

### Icon

Use `.z-button-icon` class to create an icon button, which can be used for social icons or toolbars.

```html
<div class="display-flex gap-x" style="--gap-x: 2">
  <button class="z-button z-button-default z-button-icon">
    <z-icon icon="copy"></z-icon>
  </button>
  <button class="z-button z-button-default z-button-icon">
    <z-icon icon="file"></z-icon>
  </button>
  <button class="z-button z-button-default z-button-icon">
    <z-icon icon="trash"></z-icon>
  </button>
</div>
```

### Group

To create a button group, add the `.z-button-group` class to a `<div>` element around the buttons. That's it!

```html
<div>
  <div class="z-button-group">
    <button class="z-button z-button-secondary">Button</button>
    <button class="z-button z-button-secondary">Button</button>
    <button class="z-button z-button-secondary">Button</button>
  </div>
</div>

<div class="mt" style="--mt: 4">
  <div class="z-button-group">
    <button class="z-button z-button-primary">Button</button>
    <button class="z-button z-button-primary">Button</button>
    <button class="z-button z-button-primary">Button</button>
  </div>
</div>

<div class="mt" style="--mt: 4">
  <div class="z-button-group">
    <button class="z-button z-button-destructive">Button</button>
    <button class="z-button z-button-destructive">Button</button>
    <button class="z-button z-button-destructive">Button</button>
  </div>
</div>
```

### Button with dropdowns

Place a `<z-drop dropdown>` after a button to trigger a dropdown menu.

```html
<div class="z-inline">
  <button class="z-button z-button-default" type="button">Dropdown</button>
  <z-drop dropdown>
    <template data-fn="template">
      <ul class="z-nav z-dropdown-nav">
        <li class="z-active"><a href="#">Active</a></li>
        <li><a href="#">Item</a></li>
        <li class="z-nav-header">Header</li>
        <li><a href="#">Item</a></li>
        <li><a href="#">Item</a></li>
        <li class="z-nav-divider"></li>
        <li><a href="#">Item</a></li>
      </ul>
    </template>
  </z-drop>
</div>
```

### Loading

Combine `.z-button` with a spinning icon or inline SVG using `.animate-spin` to indicate a loading state.

```html
<div class="gap display-flex flex-wrap items-center" style="--gap: 2">
  <button class="z-button z-button-primary gap-x" style="--gap-x: 2" type="button">
    <z-icon class="size animate-spin" style="--size: 4" icon="loader"></z-icon>
    <span>Loading</span>
  </button>
  <button class="z-button gap-x" style="--gap-x: 2" type="button" disabled>
    <z-icon class="size animate-spin" style="--size: 4" icon="loader"></z-icon>
    <span>Processing</span>
  </button>
  <button class="z-button z-button-info gap-x" style="--gap-x: 2" type="button">
    <svg
      class="size animate-spin"
      style="--size: 4"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
    <span>Logging in</span>
  </button>
</div>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-button-bg` | `var(--z-bg)` | `.z-button` | `background-color` | Background color of the button. |
| `--z-button-bg-o` | `100%` | `.z-button` | `background-color` | Opacity applied to the background color. |
| `--z-button-border` | `var(--z-border)` | `.z-button` | `border-color` | Border color. |
| `--z-button-border-o` | `var(--z-border-o)` | `.z-button` | `border-color` | Opacity applied to the border color. |
| `--z-button-color` | `var(--z-bg-f)` | `.z-button` | `color` | Text and icon color. |
| `--z-button-disabled-o` | `50%` | `.z-button` | `opacity` | Opacity of disabled buttons. |
| `--z-button-font-size` | `var(--z-global-font-size)` | `.z-button` | `font-size` | Label font size. |
| `--z-button-font-weight` | `500` | `.z-button` | `font-weight` | Label font weight. |
| `--z-button-height` | `calc(var(--z-global-font-size) * var(--z-interactive-height-multiplier))` | `.z-button` | `height` | Button height, derived from the font size and the interactive height multiplier. |
| `--z-button-hover-bg` | `var(--z-accent)` | `.z-button` | `background-color` | Background color on hover. |
| `--z-button-hover-bg-o` | `4%` | `.z-button` | `background-color` | Opacity applied to the hover background color. |
| `--z-button-hover-color` | `var(--z-accent-f)` | `.z-button` | `color` | Text and icon color on hover. |
| `--z-button-icon-size` | `1rem` | `.z-button` | `height`, `width` | Width and height of icons inside the button. |
| `--z-button-line-height` | `var(--z-global-line-height)` | `.z-button` | `line-height` | Label line height. |
| `--z-button-padding` | `var(--z-button-padding-block) var(--z-button-padding-inline)` | `.z-button` | `padding` | Shorthand padding assembled from the block and inline padding variables. |
| `--z-button-padding-block` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-block-multiplier) )` | `.z-button` | `padding` | Vertical padding; feeds `--z-button-padding`. |
| `--z-button-padding-inline` | `calc( var(--z-global-font-size) * var(--z-interactive-padding-inline-multiplier) )` | `.z-button` | `padding` | Horizontal padding; feeds `--z-button-padding`. |
| `--z-button-radius` | `var(--z-global-radius)` | `.z-button` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius. |
| `--z-button-shadow` | `var(--z-global-shadow-small)` | `.z-button` | `box-shadow` | Box shadow. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-button` | `root` | `.z-button` | Base class for styled buttons and button-like links. |
| `.z-button-danger` | `modifier` | `.z-button` | Danger color scheme with white text. |
| `.z-button-default` | `modifier` | `.z-button` | Neutral surface color scheme. |
| `.z-button-ghost` | `modifier` | `.z-button` | Transparent background and border with no shadow; an accent tint appears on hover. |
| `.z-button-group` | `element` | `.z-button` | Joins adjacent buttons into one segmented unit with shared radius and shadow. |
| `.z-button-icon` | `element` | `.z-button` | Square icon-only button with no padding. |
| `.z-button-info` | `modifier` | `.z-button` | Info color scheme with white text. |
| `.z-button-large` | `modifier` | `.z-button` | Large size: taller height and wider padding. |
| `.z-button-medium` | `modifier` | `.z-button` | Medium size. |
| `.z-button-outline` | `modifier` | `.z-button` | Transparent background with colored border and text; combines with the color schemes. |
| `.z-button-primary` | `modifier` | `.z-button` | Primary color scheme. |
| `.z-button-secondary` | `modifier` | `.z-button` | Subtle secondary color scheme with a faint tinted background. |
| `.z-button-small` | `modifier` | `.z-button` | Small size with reduced font and padding. |
| `.z-button-success` | `modifier` | `.z-button` | Success color scheme with white text. |
| `.z-button-text` | `modifier` | `.z-button` | Inline text button with an animated underline and no background, border, or padding. |
| `.z-button-warning` | `modifier` | `.z-button` | Warning color scheme with white text. |
| `.z-button-xsmall` | `modifier` | `.z-button` | Extra-small size with reduced font and padding. |

## Notes

- Buttons are plain elements styled by class; there is no custom element or JavaScript API.
- Size classes adjust the interactive height and padding multipliers; xsmall and small also switch to the small global font size.

## Guides

- [Introduction](https://next.0build.dev/docs/guides/introduction.md)
- [Theming](https://next.0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
- [Gradients](https://next.0build.dev/docs/guides/gradients.md)
