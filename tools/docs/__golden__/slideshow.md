# Slideshow (`<z-slideshow>`)

> Full-width deck carousel with slide/fade/scale/pull/push transitions, aspect-ratio sizing, drag/swipe, and autoplay.

- **Kind:** controller
- **Category:** navigation
- **Inherits:** `CarouselBase`, `Controller`, `Base`

## Examples

### Autoplay Deck

Slides live in `.z-slideshow-items`; `ratio` sizes the deck. `animation` picks the transition (`slide`, `fade`, `scale`, `pull`, `push`). Autoplay pauses while the deck is hovered or focused.

```html
<z-slideshow ratio="16:9" animation="fade" autoplay>
  <div class="z-slideshow-items">
    <div class="display-grid place-content-center">First slide</div>
    <div class="display-grid place-content-center">Second slide</div>
    <div class="display-grid place-content-center">Third slide</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slideshow>
```

### Pull, Push & Ken Burns

`animation` picks the deck transition: `slide` (default), `fade`, `scale`, `pull`, or `push`. Ken Burns is a per-image CSS animation — add `.z-animation-kenburns` to an `<img>` inside a slide (size it to cover the slide). `duration`, `velocity`, and `easing` tune the timing.

```html
<h3 class="z-h3">Pull</h3>
<z-slideshow animation="pull" ratio="16:9">
  <div class="z-slideshow-items">
    <div class="display-grid place-content-center">Pull 1</div>
    <div class="display-grid place-content-center">Pull 2</div>
    <div class="display-grid place-content-center">Pull 3</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slideshow>

<h3 class="z-h3">Push</h3>
<z-slideshow animation="push" ratio="16:9">
  <div class="z-slideshow-items">
    <div class="display-grid place-content-center">Push 1</div>
    <div class="display-grid place-content-center">Push 2</div>
    <div class="display-grid place-content-center">Push 3</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slideshow>

<h3 class="z-h3">Ken Burns</h3>
<z-slideshow ratio="16:9" autoplay>
  <div class="z-slideshow-items">
    <div>
      <img class="z-animation-kenburns" src="https://picsum.photos/id/1015/1200/675" alt="River valley" style="width: 100%; height: 100%; object-fit: cover">
    </div>
    <div>
      <img class="z-animation-kenburns" src="https://picsum.photos/id/1016/1200/675" alt="Canyon" style="width: 100%; height: 100%; object-fit: cover">
    </div>
  </div>
</z-slideshow>
```

```html
<z-slideshow ratio="16:9">
  <div class="z-slideshow-items">
    <div>
      <img class="z-animation-kenburns" src="photo.jpg" alt=""
           style="width: 100%; height: 100%; object-fit: cover">
    </div>
  </div>
</z-slideshow>
```

> **Note:** Only one slide is visible at a time; without an explicit active slide the first child shows. The Ken Burns image loads from the network (picsum.photos).

### Ratio & Height Limits

`ratio` sets the deck's aspect ratio (default `16:9`); `ratio="false"` removes it so the deck follows its content. `min-height` and `max-height` constrain the deck (bare numbers are pixels). The ratio is also exposed as `--z-slideshow-ratio` for CSS overrides.

```html
<h3 class="z-h3">4:3 ratio</h3>
<z-slideshow ratio="4:3">
  <div class="z-slideshow-items">
    <div class="display-grid place-content-center">Slide 1</div>
    <div class="display-grid place-content-center">Slide 2</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slideshow>

<h3 class="z-h3">No ratio, min-height 200</h3>
<z-slideshow ratio="false" min-height="200">
  <div class="z-slideshow-items">
    <div class="display-grid place-content-center">The deck keeps at least 200 px height.</div>
    <div class="display-grid place-content-center">Second slide.</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slideshow>
```

> **Tip:** For full-bleed hero decks, combine `ratio="false"` with `min-height="400"` and size the slides' content yourself.

### Dotnav & Manual Controls

An empty `.z-slideshow-nav` list is auto-populated with one control per slide; style it with `.z-dotnav` or `.z-thumbnav`. Manual controls use `data-slideshow-item="<index|value>"` anywhere inside the host. Arrow controls keep using `data-part="previous"` / `data-part="next"`.

```html
<z-slideshow ratio="16:9">
  <div class="z-slideshow-items">
    <div class="display-grid place-content-center">Slide 1</div>
    <div class="display-grid place-content-center">Slide 2</div>
    <div class="display-grid place-content-center">Slide 3</div>
    <div class="display-grid place-content-center">Slide 4</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
    <button type="button" class="z-button z-button-small" data-slideshow-item="3">Jump to last</button>
  </div>
  <ul class="z-slideshow-nav z-dotnav justify-center"></ul>
</z-slideshow>
```

```html
<z-slideshow>
  <div class="z-slideshow-items">…</div>
  <ul class="z-slideshow-nav z-dotnav"></ul>
</z-slideshow>
```

> **Note:** `finite` stops at the ends; `no-drag` disables swipe; `data-slideshow-ignore` excludes a child from the deck. Navigation keyboard behavior matches the slider (tablist, arrows, Home/End).

### Video Slides

Put a `<video>` in a slide and mark it `data-autoplay` to play while the slide is active; videos pause automatically when the slide becomes inactive. `data-keep-playing` keeps a video running across slide changes. Mute autoplaying videos so browsers allow playback.

```html
<z-slideshow ratio="16:9">
  <div class="z-slideshow-items">
    <div>
      <video data-autoplay muted loop playsinline style="width: 100%; height: 100%; object-fit: cover"
             src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"></video>
    </div>
    <div>
      <video muted loop playsinline style="width: 100%; height: 100%; object-fit: cover"
             src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"></video>
    </div>
    <div class="display-grid place-content-center">A plain content slide.</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slideshow>
```

> **Note:** The sample videos load from the network (Google sample bucket). The same hooks work on the slider. Autoplay of the deck itself pauses while a video slide is being interacted with.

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
| `--z-slideshow-ratio` | `16 / 9` | `z-slideshow .z-slideshow-items` | `aspect-ratio` | Aspect ratio applied to the items container, set from the `ratio` attribute. |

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

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Slider](https://0build.dev/docs/components/slider.md)
- [Switcher](https://0build.dev/docs/components/switcher.md)
