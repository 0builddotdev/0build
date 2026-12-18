# Slide Nav (`.z-slidenav`)

> Arrow-style previous/next buttons for carousels and lightboxes, with a large variant and container positioning.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

Add the `.z-slidenav` class to `<a>` or `<button>` elements with previous or next arrow icons to build slide navigation controls.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <a class="z-slidenav" href="#" aria-label="Previous">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  </a>
  <a class="z-slidenav" href="#" aria-label="Next">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  </a>
</div>
```

### Slidenav container

To display a conjoint slidenav, wrap the slidenav items inside a `<div>` element and add the `.z-slidenav-container` class, as well as one of the `.z-position-*` classes.

```html
<div class="z-slidenav-container">
  <a class="z-slidenav" href="#" aria-label="Previous">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  </a>
  <a class="z-slidenav" href="#" aria-label="Next">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  </a>
</div>
```

### Position as overlay

Combine `.z-slidenav` with `.z-position-*` utilities inside a positioned container such as `<z-slideshow>` to overlay previous and next controls.

```html
<z-slideshow class="z-position-relative z-visible-toggle" ratio="16:9">
  <div class="z-slideshow-items">
    <div>
      <img
        src="https://picsum.photos/id/1018/800/450"
        alt="Mountain landscape"
        style="width: 100%; height: 100%; object-fit: cover; display: block"
      />
    </div>
    <div>
      <img
        src="https://picsum.photos/id/1002/800/450"
        alt="Coastal rocks"
        style="width: 100%; height: 100%; object-fit: cover; display: block"
      />
    </div>
    <div>
      <img
        src="https://picsum.photos/id/1015/800/450"
        alt="River valley"
        style="width: 100%; height: 100%; object-fit: cover; display: block"
      />
    </div>
  </div>

  <a
    class="z-slidenav z-hidden-hover z-position-center-left z-position-small"
    href="#"
    data-slideshow-item="previous"
    aria-label="Previous slide"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  </a>
  <a
    class="z-slidenav z-hidden-hover z-position-center-right z-position-small"
    href="#"
    data-slideshow-item="next"
    aria-label="Next slide"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  </a>
</z-slideshow>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-slidenav-active-bg` | `var(--z-bg)` | `.z-slidenav` | `background-color` | Active background base color, mixed with transparency using `--z-slidenav-active-bg-o`. |
| `--z-slidenav-active-bg-o` | `100%` | `.z-slidenav` | `background-color` | Active background opacity percentage used in the mix. |
| `--z-slidenav-active-color` | `var(--z-bg-f)` | `.z-slidenav` | `color` | Active icon base color, mixed with transparency using `--z-slidenav-active-color-o`. |
| `--z-slidenav-active-color-o` | `100%` | `.z-slidenav` | `color` | Active icon opacity percentage used in the mix. |
| `--z-slidenav-bg` | `var(--z-bg)` | `.z-slidenav` | `background-color` | Background base color, mixed with transparency using `--z-slidenav-bg-o`. |
| `--z-slidenav-bg-o` | `100%` | `.z-slidenav` | `background-color` | Background opacity percentage used in the mix. |
| `--z-slidenav-border-color` | `var(--z-border)` | `.z-slidenav` | `border-color` | Border base color, mixed with transparency using `--z-slidenav-border-color-o`. |
| `--z-slidenav-border-color-o` | `var(--z-border-o)` | `.z-slidenav` | `border-color` | Border opacity percentage used in the mix. |
| `--z-slidenav-border-width` | `1px` | `.z-slidenav` | `border-width` | Border width of the arrow button. |
| `--z-slidenav-height` | `2.25rem` | `.z-slidenav` | `height` | Height of the arrow button. |
| `--z-slidenav-hover-bg` | `var(--z-bg)` | `.z-slidenav` | `background-color` | Hover background base color, mixed with transparency using `--z-slidenav-hover-bg-o`. |
| `--z-slidenav-hover-bg-o` | `100%` | `.z-slidenav` | `background-color` | Hover background opacity percentage used in the mix. |
| `--z-slidenav-hover-color` | `var(--z-bg-f)` | `.z-slidenav` | `color` | Hover icon base color, mixed with transparency using `--z-slidenav-hover-color-o`. |
| `--z-slidenav-hover-color-o` | `100%` | `.z-slidenav` | `color` | Hover icon opacity percentage used in the mix. |
| `--z-slidenav-large-padding` | `10px` | `.z-slidenav-lg` | `padding` | Padding of the large variant. |
| `--z-slidenav-radius` | `9999px` | `.z-slidenav` | `border-radius` | Corner radius of the arrow button. |
| `--z-slidenav-shadow` | `var(--z-global-shadow-small)` | `.z-slidenav` | `box-shadow` | Box shadow of the arrow button. |
| `--z-slidenav-svg-height` | `1rem` | `.z-slidenav` | `height` | Height of the arrow icon. |
| `--z-slidenav-svg-width` | `1rem` | `.z-slidenav` | `width` | Width of the arrow icon. |
| `--z-slidenav-width` | `2.25rem` | `.z-slidenav` | `width` | Width of the arrow button. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-slidenav` | `root` | `.z-slidenav` | Root class of an arrow button. |
| `.z-slidenav-container` | `element` | `.z-slidenav` | Wrapper positioning arrows over the content edges. |
| `.z-slidenav-lg` | `element` | `.z-slidenav` | Large arrow variant. |

## Accessibility

> Carousel/lightbox arrows receive `aria-label` and `aria-controls` from their controller; standalone arrows need their own labels.

## Notes

- Slidenav is a CSS layer; `data-part="previous"`/`data-part="next"` wires arrows into slider/slideshow, and the lightbox uses the same class for its chrome buttons.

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

## Related

- [Slider](https://0build.dev/docs/components/slider.md)
- [Slideshow](https://0build.dev/docs/components/slideshow.md)
- [Lightbox](https://0build.dev/docs/components/lightbox.md)
