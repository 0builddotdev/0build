# Slideshow (`<z-slideshow>`)

> Full-width deck carousel with slide/fade/scale/pull/push transitions, aspect-ratio sizing, drag/swipe, and autoplay.

- **Kind:** controller
- **Category:** navigation
- **Inherits:** `CarouselBase`, `Controller`, `Base`

## Examples

### Usage

Place `.z-slideshow-items` inside `<z-slideshow>` with `ratio="16:9"`, `.z-slidenav` controls, and `<ul class="z-slideshow-nav z-dotnav">`.

```html
<z-slideshow ratio="16:9">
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
        src="https://picsum.photos/id/1015/800/450"
        alt="River valley"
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
  </div>

  <a
    class="z-slidenav z-position-center-left z-position-small"
    href="#"
    data-slideshow-item="previous"
    aria-label="Previous slide"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  </a>
  <a
    class="z-slidenav z-position-center-right z-position-small"
    href="#"
    data-slideshow-item="next"
    aria-label="Next slide"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  </a>

  <ul class="z-slideshow-nav z-dotnav mt justify-center" style="--mt: 3"></ul>
</z-slideshow>
```

### Animations (slide, fade, scale, pull, push)

Set `animation` to `slide` (default), `fade`, `scale`, `pull`, or `push`.

```html
<div class="display-grid md:grid-cols gap" style="--md-grid-cols: 2; --gap: 6">
  <div>
    <div class="z-text-small mb" style="--mb: 2"><code>animation="fade"</code></div>
    <z-slideshow animation="fade" ratio="4:3">
      <div class="z-slideshow-items">
        <div>
          <img
            src="https://picsum.photos/id/1018/640/480"
            alt="Fade 1"
            style="width: 100%; height: 100%; object-fit: cover; display: block"
          />
        </div>
        <div>
          <img
            src="https://picsum.photos/id/1015/640/480"
            alt="Fade 2"
            style="width: 100%; height: 100%; object-fit: cover; display: block"
          />
        </div>
        <div>
          <img
            src="https://picsum.photos/id/1002/640/480"
            alt="Fade 3"
            style="width: 100%; height: 100%; object-fit: cover; display: block"
          />
        </div>
      </div>
      <a
        class="z-slidenav z-position-center-left z-position-small"
        href="#"
        data-slideshow-item="previous"
        aria-label="Previous slide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </a>
      <a
        class="z-slidenav z-position-center-right z-position-small"
        href="#"
        data-slideshow-item="next"
        aria-label="Next slide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </a>
      <ul class="z-slideshow-nav z-dotnav mt justify-center" style="--mt: 2"></ul>
    </z-slideshow>
  </div>

  <div>
    <div class="z-text-small mb" style="--mb: 2"><code>animation="scale"</code></div>
    <z-slideshow animation="scale" ratio="4:3">
      <div class="z-slideshow-items">
        <div>
          <img
            src="https://picsum.photos/id/1019/640/480"
            alt="Scale 1"
            style="width: 100%; height: 100%; object-fit: cover; display: block"
          />
        </div>
        <div>
          <img
            src="https://picsum.photos/id/1020/640/480"
            alt="Scale 2"
            style="width: 100%; height: 100%; object-fit: cover; display: block"
          />
        </div>
        <div>
          <img
            src="https://picsum.photos/id/1021/640/480"
            alt="Scale 3"
            style="width: 100%; height: 100%; object-fit: cover; display: block"
          />
        </div>
      </div>
      <a
        class="z-slidenav z-position-center-left z-position-small"
        href="#"
        data-slideshow-item="previous"
        aria-label="Previous slide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </a>
      <a
        class="z-slidenav z-position-center-right z-position-small"
        href="#"
        data-slideshow-item="next"
        aria-label="Next slide"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </a>
      <ul class="z-slideshow-nav z-dotnav mt justify-center" style="--mt: 2"></ul>
    </z-slideshow>
  </div>
</div>
```

### Autoplay

Add `autoplay` and `autoplay-interval` (in milliseconds) to cycle slides automatically while pausing on hover or focus.

```html
<z-slideshow autoplay autoplay-interval="3500" ratio="16:9">
  <div class="z-slideshow-items">
    <div>
      <img
        src="https://picsum.photos/id/1018/800/450"
        alt="Autoplay slide 1"
        style="width: 100%; height: 100%; object-fit: cover; display: block"
      />
    </div>
    <div>
      <img
        src="https://picsum.photos/id/1015/800/450"
        alt="Autoplay slide 2"
        style="width: 100%; height: 100%; object-fit: cover; display: block"
      />
    </div>
    <div>
      <img
        src="https://picsum.photos/id/1002/800/450"
        alt="Autoplay slide 3"
        style="width: 100%; height: 100%; object-fit: cover; display: block"
      />
    </div>
  </div>

  <ul class="z-slideshow-nav z-dotnav mt justify-center" style="--mt: 3"></ul>
</z-slideshow>
```

### Thumbnail navigation

Pair `<ul class="z-slideshow-nav z-thumbnav">` with `data-slideshow-item` indices to jump directly to any slide via thumbnail previews.

```html
<z-slideshow class="z-position-relative" animation="fade" ratio="16:9">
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

  <div class="z-position-small z-position-bottom-center">
    <ul class="z-slideshow-nav z-thumbnav">
      <li data-slideshow-item="0">
        <a href="#">
          <img src="https://picsum.photos/id/1018/800/450" width="100" height="56" alt="Slide 1" />
        </a>
      </li>
      <li data-slideshow-item="1">
        <a href="#">
          <img src="https://picsum.photos/id/1002/800/450" width="100" height="56" alt="Slide 2" />
        </a>
      </li>
      <li data-slideshow-item="2">
        <a href="#">
          <img src="https://picsum.photos/id/1015/800/450" width="100" height="56" alt="Slide 3" />
        </a>
      </li>
    </ul>
  </div>
</z-slideshow>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `animation` | `SlideshowAnimation` | `'slide'` | — | Deck transition: `slide` (default), `fade`, `scale`, `pull`, or `push`. |
| `ratio` | `string` | `'16:9'` | — | Aspect ratio of the items container, e.g. `16:9`; `false`/`none` removes the ratio. Sets `--z-slideshow-ratio` and `aspect-ratio` on the list. |
| `min-height` | `string` | `''` | — | Minimum height of the items container; bare numbers are treated as pixels. |
| `max-height` | `string` | `''` | — | Maximum height of the items container; bare numbers are treated as pixels. |

### Inherited from `CarouselBase`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `active` | `number` | — | `CarouselBase` | Index of the active slide; setting it navigates to that slide. `-1` before initialization. |
| `finite` | `boolean` | `false` | `CarouselBase` | Stops at the first/last slide instead of looping; boundary controls are hidden and disabled. |
| `autoplay` | `boolean` | `false` | `CarouselBase` | Advances automatically every `autoplay-interval` ms; ticks pause while hovered, focused within, dragging, or the document is hidden. |
| `autoplay-interval` | `number` | `7000` | `CarouselBase` | Autoplay interval in milliseconds (minimum 500, default 7000). |
| `no-pause-on-hover` | `boolean` | `false` | `CarouselBase` | Keeps autoplay running while the pointer is over the carousel. |
| `no-drag` | `boolean` | `false` | `CarouselBase` | Disables pointer drag/swipe navigation. |
| `duration` | `number` | `0` | `CarouselBase` | Transition duration in ms. When unset, the component default (slider 350, slideshow 450) divided by `velocity` is used; an explicit `0` makes transitions instant. |
| `velocity` | `number` | `1` | `CarouselBase` | Speed multiplier applied to the default duration (default 1); ignored when `duration` is set. |
| `easing` | `string` | `''` | `CarouselBase` | CSS easing for programmatic transitions; empty uses the component default. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `active`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `active` | `z-active` | ✓ | — | Class applied to the active slide and nav controls (default `z-active`). |
| `dragging` | `z-dragging` | ✓ | — | Class applied to the items list while a pointer drag is in progress (default `z-dragging`). |
| `next` | — | ✓ | — | Marker part for the next-arrow control (`data-part="next"`). |
| `previous` | — | ✓ | — | Marker part for the previous-arrow control (`data-part="previous"`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-slideshow-ratio` | `16 / 9` | `.z-slideshow-viewport` | `aspect-ratio` | Aspect ratio applied to the items container, set from the `ratio` attribute. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-slideshow:before-change` | ✓ | `Record<string, unknown>` | Cancelable; fires before the active slide changes. Detail carries `index`, `previousIndex`, `slide`, `previousSlide`, `value`, and `dir`. |
| `z-slideshow:before-hide` | ✓ | `Record<string, unknown>` | Cancelable; fires before the outgoing slide hides, with the same detail as `before-change`. |
| `z-slideshow:before-show` | ✓ | `Record<string, unknown>` | Cancelable; fires before the incoming slide shows, with the same detail as `before-change`. |
| `z-slideshow:change` | — | `Record<string, unknown>` | Fires when the active slide changes, with the same detail as `before-change`. |
| `z-slideshow:hidden` | — | `Record<string, unknown>` | Fires after the outgoing slide's transition completes. |
| `z-slideshow:hide` | — | `Record<string, unknown>` | Fires when the outgoing slide starts hiding. |
| `z-slideshow:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |
| `z-slideshow:show` | — | `Record<string, unknown>` | Fires when the incoming slide starts showing. |
| `z-slideshow:shown` | — | `Record<string, unknown>` | Fires after the incoming slide's transition completes. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `count()` | — | `number` | Returns the number of slides. |
| `index()` | — | `number` | Returns the current active index. |
| `next()` | `animate?: boolean = true` | `Promise<boolean>` | Advances to the next slide (wraps unless `finite`); resolves to whether the index changed. |
| `previous()` | `animate?: boolean = true` | `Promise<boolean>` | Moves to the previous slide (wraps unless `finite`); resolves to whether the index changed. |
| `refresh()` | — | `void` | Finalizes any running transition and re-initializes sizing, navigation, and autoplay. |
| `show()` | `target: number \| 'next' \| 'previous' \| 'first' \| 'last' \| string`, `animate?: boolean = true` | `Promise<boolean>` | Navigates to an index, `next`/`previous`/`first`/`last`, or a slide's `data-value`/id; resolves to whether the index changed. Cancelable `before-*` events can veto it. |
| `startAutoplay()` | — | `void` | Starts the autoplay timer; a no-op unless `autoplay` is enabled. |
| `stopAutoplay()` | — | `void` | Stops the autoplay timer. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-auto-nav-item` | — | `descendant` | `config` | Marks nav items generated by the carousel; a fully auto nav is rebuilt to match the slide count. |
| `data-autoplay` | — | `descendant` | `config` | On a slide video: plays it while the slide is active. |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |
| `data-keep-playing` | — | `descendant` | `config` | On a slide video: keeps it playing when the slide becomes inactive. |
| `data-part` | `next`, `previous` | `descendant` | `marker` | Marks arrow controls: `data-part="previous"` and `data-part="next"`. |
| `data-value` | — | `descendant` | `read-only` | On a slide: its command value, usable as a `show()` target and carried in event detail. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-active` | `state` | `.z-slideshow` | State class on the visible slide. |
| `.z-dragging` | `state` | `.z-slideshow` | State class on the deck during a drag. |
| `.z-slideshow` | `root` | `z-slideshow` | Root class, also styled on the `z-slideshow` host. |
| `.z-slideshow-items` | `element` | `.z-slideshow` | The deck container holding the slides; sized by `ratio`/`min-height`/`max-height`. |
| `.z-slideshow-viewport` | `element` | `.z-slideshow` | Overflow-clipping viewport wrapper around `.z-slideshow-items`; auto-created if omitted and sized by `ratio`/`min-height`/`max-height`. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowLeft` / `ArrowRight` | Previous/next slide (direction flips in RTL). | — |
| `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` / `Home` / `End` | Move within a nav tablist; Home/End jump to the first/last slide. | Focus is inside a `.z-slideshow-nav` list. |

## Accessibility

> The host is a `role="region"` with `aria-roledescription="carousel"`; slides are `tabpanel`s (with nav) or `group`s labeled `n of total`.

> Nav lists become `role="tablist"` with roving tabindex; the items list is `aria-live="polite"`, switched to `off` while autoplay runs.

## Notes

- The deck is `.z-slideshow-items` (or `[data-part="items"]` / `[data-part="list"]`); nav is `.z-slideshow-nav` (or `[data-part="nav"]`).
- Nav controls target slides with `data-slideshow-item="<index|value>"`; `data-slideshow-ignore` excludes a child from the slide list.
- Only one slide is visible at a time; without an explicit active slide the first child shows.
- Drag navigation suppresses the follow-up click and ignores interactive content; slide videos follow `data-autoplay`/`data-keep-playing`.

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

## Related

- [Slider](https://next.0build.dev/docs/components/slider.md)
- [Switcher](https://next.0build.dev/docs/components/switcher.md)
