# Card (`.z-card`)

> Content container with header, body, and footer regions and seven color schemes.

- **Kind:** css
- **Category:** layout

## Examples

### Usage

The Card component consists of the card itself, the card body and an optional card title. Typically, cards are arranged in grid columns.

```html
<div class="z-card z-card-body max-w-sm">
  <h3 class="z-card-title">Default</h3>
  <p class="mt" style="--mt: 4">
    Lorem ipsum <a href="#">dolor</a> sit amet, consectetur adipiscing elit, sed
    do eiusmod tempor incididunt ut labore et dolore magna aliqua.
  </p>
</div>
```

### Style modifiers

There are several style modifiers available. Just add one of the following classes to apply a different look.

```html
<div class="display-grid gap md:grid-cols" style="--gap: 4; --md-grid-cols: 2">
  <div>
    <div class="z-card z-card-body">
      <h3 class="z-card-title">Default</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
  <div>
    <div class="z-card z-card-body z-card-primary">
      <h3 class="z-card-title">Primary</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
  <div>
    <div class="z-card z-card-body z-card-secondary">
      <h3 class="z-card-title">Secondary</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
  <div>
    <div class="z-card z-card-body z-card-success">
      <h3 class="z-card-title">Success</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
  <div>
    <div class="z-card z-card-body z-card-warning">
      <h3 class="z-card-title">Warnng</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
  <div>
    <div class="z-card z-card-body z-card-info">
      <h3 class="z-card-title">Info</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
  <div>
    <div class="z-card z-card-body z-card-danger">
      <h3 class="z-card-title">Danger</h3>
      <p class="mt" style="--mt: 4">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      </p>
    </div>
  </div>
</div>
```

### Header and footer

You can also divide a card into header and footer — around the default body. Just add the `.z-card-header` or `.z-card-footer` class to a `<div>` element inside the card.

```html
<div class="z-card max-w-sm">
  <div class="z-card-header">
    <h3 class="z-card-title">Create project</h3>
    <p class="mt color" style="--mt: 2; --color: var(--z-muted-f)">
      Deploy your new project in one-click.
    </p>
  </div>
  <div class="z-card-body">
    <div class="">
      <label class="z-form-label" for="name">Name</label>
      <div class="z-form-controls mt" style="--mt: 2">
        <input
          class="z-input"
          id="name"
          type="text"
          aria-describedby="name-help-block"
          placeholder="Name"
        />
        <div id="name-help-block" class="z-form-help mt" style="--mt: 2">
          The name of your project.
        </div>
      </div>
    </div>

    <div class="mt" style="--mt: 4">
      <label class="z-form-label" for="framework">Framework</label>
      <div class="z-form-controls mt" style="--mt: 2">
        <select class="z-select" name="framework">
          <option value="sveltekit">Sveltekit</option>
          <option value="astro" selected>Astro</option>
        </select>
      </div>
    </div>
  </div>

  <div class="z-card-footer display-flex justify-between">
    <button class="z-button z-button-default">Cancel</button>
    <button class="z-button z-button-primary">Deploy</button>
  </div>
</div>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-card-adjacent-padding` | `0` | `.z-card` | `padding-block-start` | Top padding of a body that follows a header, or a footer that follows a body. |
| `--z-card-bg` | `var(--z-card)` | `.z-card` | `background-color` | Surface background color. |
| `--z-card-bg-o` | `100%` | `.z-card` | `background-color` | Opacity applied to the surface background color. |
| `--z-card-border-color` | `var(--z-border)` | `.z-card` | `border` | Border color. |
| `--z-card-border-color-o` | `var(--z-border-o)` | `.z-card` | `border` | Opacity applied to the border color. |
| `--z-card-border-width` | `1px` | `.z-card` | `border` | Border width. |
| `--z-card-color` | `var(--z-card-f)` | `.z-card` | `color` | Text color. |
| `--z-card-color-o` | `100%` | `.z-card` | `color` | Opacity applied to the text color. |
| `--z-card-header-footer-padding` | `0` | `.z-card` | `padding-block-start` | Top padding of a footer that follows a header. |
| `--z-card-padding` | `1rem` | `.z-card` | `padding` | Padding of the header, body, and footer regions. |
| `--z-card-radius` | `var(--z-global-radius)` | `.z-card` | `border-radius` | Corner radius. |
| `--z-card-shadow` | `var(--z-global-shadow)` | `.z-card` | `box-shadow` | Box shadow. |
| `--z-card-title-font-size` | `1.125rem` | `.z-card-title` | `font-size` | Font size of the card title. |
| `--z-card-title-height` | `1` | `.z-card-title` | `line-height` | Line height of the card title. |
| `--z-card-title-tracking` | `-0.025em` | `.z-card-title` | `letter-spacing` | Letter spacing of the card title. |
| `--z-card-title-weight` | `600` | `.z-card-title` | `font-weight` | Font weight of the card title. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-card` | `root` | `.z-card` | Container surface with border, radius, and shadow. |
| `.z-card-body` | `element` | `.z-card` | Main content region with padding. |
| `.z-card-danger` | `modifier` | `.z-card` | Danger color scheme with white text. |
| `.z-card-footer` | `element` | `.z-card` | Bottom region for actions or metadata. |
| `.z-card-header` | `element` | `.z-card` | Top region, typically holding the title. |
| `.z-card-info` | `modifier` | `.z-card` | Info color scheme with white text. |
| `.z-card-muted` | `modifier` | `.z-card` | Muted color scheme with a faint tinted background. |
| `.z-card-primary` | `modifier` | `.z-card` | Primary color scheme. |
| `.z-card-secondary` | `modifier` | `.z-card` | Secondary color scheme with a faint tinted background. |
| `.z-card-success` | `modifier` | `.z-card` | Success color scheme with white text. |
| `.z-card-title` | `element` | `.z-card` | Card heading typography. |
| `.z-card-warning` | `modifier` | `.z-card` | Warning color scheme with white text. |

## Notes

- The last child of each region loses its bottom margin so regions sit flush.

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
