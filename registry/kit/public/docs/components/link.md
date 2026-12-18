# Link (`.z-link`)

> Link styles: underlined, muted, hover-only underline, reset, and parent toggle.

- **Kind:** css
- **Category:** general

## Examples

### Usage

To apply this component, add the `.z-link` class to an `<a>` element.

```html
<a class="z-link" href="#">Link</a>
```

### Muted modifier

If you want the link to apply a muted style instead, just add the `.z-link-muted` class to the anchor element. You can also add the class to a parent element, and it will be applied to all `<a>` elements inside it.

```html
<a class="z-link-muted" href="#">Link</a>

<p class="z-link-muted mt" style="--mt: 4">
  Lorem ipsum <a href="#">dolor sit</a> amet, consectetur adipiscing elit, sed
  do <a href="#">eiusmod</a> tempor incididunt ut
  <a href="#">labore et</a> dolore magna aliqua.
</p>
```

### Text modifier

To make a link appear like body text and apply a hover effect, add the `.z-link-text` class to the anchor element. You can also add the class to a parent element, and it will be applied to all `<a>` elements inside it.

```html
<ul class="z-link-text z-list">
  <li><a href="#">Link</a></li>
  <li><a href="#">Link</a></li>
  <li><a href="#">Link</a></li>
</ul>
```

### Reset modifier

To reset a link's color, so that it inherits the color from its parent, add the `.z-link-reset` class. There won't be any hover effect at all.

```html
<a class="z-link-reset" href="#">Link</a>

<h3 class="z-h3 mt" style="--mt: 4">
  <a class="z-link-reset" href="#">Heading</a>
</h3>
```

### Toggle

To use an anchor as a parent element and apply the link style on one of its child elements, just add the `.z-link-toggle` class to the parent element and one of the `.z-link-*` classes to the child element. For instance, you can link the whole card and still have the hover effect on the heading.

```html
<a href class="z-card z-card-body z-link-toggle display-block max-w-sm">
  <h3 class="z-card-title">
    <span class="z-link-text">Heading</span>
  </h3>
  <p class="mt" style="--mt: 4">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
    tempor incididunt ut labore et dolore magna aliqua.
  </p>
</a>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-link-font-weight` | `500` | `.z-link` | `font-weight` | Font weight of underlined links. |
| `--z-link-muted-color` | `var(--z-muted-f)` | `a.z-link-muted, .z-link-muted a, .z-link-toggle .z-link-muted` | `color` | Text color of muted links. |
| `--z-link-muted-color-o` | `100%` | `a.z-link-muted, .z-link-muted a, .z-link-toggle .z-link-muted` | `color` | Opacity applied to the muted link color. |
| `--z-link-muted-font-weight` | `500` | `a.z-link-muted, .z-link-muted a, .z-link-toggle .z-link-muted` | `font-weight` | Font weight of muted links. |
| `--z-link-underline-offset` | `4px` | `.z-link` | `text-underline-offset` | Distance between the text and its underline. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-link` | `root` | `.z-link` | Underlined link with medium font weight. |
| `.z-link-muted` | `modifier` | `.z-link` | Muted-color underlined link; also styles links inside a muted container. |
| `.z-link-reset` | `modifier` | `.z-link` | Removes underline and restores normal font weight. |
| `.z-link-text` | `modifier` | `.z-link` | Plain text link that underlines on hover. |
| `.z-link-toggle` | `modifier` | `.z-link` | Underline-free parent; hovering it underlines `.z-link-text` children and styles `.z-link-muted` children. |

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
