# Slider (`<z-slider>`)

> Scroll-snap carousel for variable-width items, with drag/swipe, seamless looping, set-based paging, centered mode, and autoplay.

- **Kind:** controller
- **Category:** navigation
- **Inherits:** `CarouselBase`, `Controller`, `Base`

## Examples

### Centered Card Slider

Slides live in `.z-slider-items`; any child is a slide. `center` keeps the active card centered, and looping is seamless unless `finite` is set. Arrow controls use `data-part="previous"` / `data-part="next"`; dot or thumb navs use `data-slider-item="<index>"`.

```html
<z-slider center>
  <div class="z-slider-items">
    <div class="z-card" style="min-width: 12rem">Card one</div>
    <div class="z-card" style="min-width: 12rem">Card two</div>
    <div class="z-card" style="min-width: 12rem">Card three</div>
    <div class="z-card" style="min-width: 12rem">Card four</div>
    <div class="z-card" style="min-width: 12rem">Card five</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slider>
```

### Dotnav & Gaps

An empty `.z-slider-nav` list is auto-populated with one control per slide (styled here with `.z-dotnav`). Manual controls use `data-slider-item="<index|value>"` anywhere inside the host. Gaps between slides are plain flex `gap` on `.z-slider-items` — the legacy negative-margin trick is no longer needed.

```html
<z-slider>
  <div class="z-slider-items" style="gap: 1rem">
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 1</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 2</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 3</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 4</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 5</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
  <ul class="z-slider-nav z-dotnav justify-center"></ul>
</z-slider>
```

```html
<z-slider>
  <div class="z-slider-items">…</div>
  <ul class="z-slider-nav z-dotnav"></ul>
  <button type="button" data-slider-item="2">Jump to slide 3</button>
</z-slider>
```

> **Note:** Nav lists become a `tablist` with roving tabindex and arrow-key navigation. `data-slider-ignore` excludes a child from the slide list; a slide's `data-value` doubles as a `show()` target.

### Set Paging & Finite Mode

`sets` navigates by viewport-wide sets of items instead of one at a time — snap points land on set anchors. `finite` disables the seamless loop: the slider stops at the first/last slide and the boundary controls are hidden and disabled.

```html
<h3 class="z-h3">Sets</h3>
<z-slider sets>
  <div class="z-slider-items" style="gap: 0.5rem">
    <div class="z-card z-card-body" style="min-width: 10rem">1</div>
    <div class="z-card z-card-body" style="min-width: 10rem">2</div>
    <div class="z-card z-card-body" style="min-width: 10rem">3</div>
    <div class="z-card z-card-body" style="min-width: 10rem">4</div>
    <div class="z-card z-card-body" style="min-width: 10rem">5</div>
    <div class="z-card z-card-body" style="min-width: 10rem">6</div>
    <div class="z-card z-card-body" style="min-width: 10rem">7</div>
    <div class="z-card z-card-body" style="min-width: 10rem">8</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous set</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next set</button>
  </div>
</z-slider>

<h3 class="z-h3">Finite</h3>
<z-slider finite>
  <div class="z-slider-items" style="gap: 0.5rem">
    <div class="z-card z-card-body" style="min-width: 10rem">First</div>
    <div class="z-card z-card-body" style="min-width: 10rem">Middle</div>
    <div class="z-card z-card-body" style="min-width: 10rem">Last</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slider>
```

> **Note:** Looping reorders slides with CSS `order` and scroll compensation, so DOM and tab order stay canonical. `active-mode="first"` marks only the first visible item active instead of all visible ones.

### Autoplay

`autoplay` advances every `autoplay-interval` ms (default 7000, minimum 500). Ticks pause while the pointer hovers the slider, focus is inside it, a drag is active, or the tab is hidden — `no-pause-on-hover` keeps it running under the pointer.

```html
<z-slider autoplay autoplay-interval="2500" center>
  <div class="z-slider-items" style="gap: 1rem">
    <div class="z-card z-card-body" style="min-width: 14rem">Hover me to pause</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 2</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 3</div>
    <div class="z-card z-card-body" style="min-width: 14rem">Slide 4</div>
  </div>
  <div class="display-flex gap-2">
    <button type="button" class="z-button z-button-small" data-part="previous">Previous</button>
    <button type="button" class="z-button z-button-small" data-part="next">Next</button>
  </div>
</z-slider>
```

> **Note:** `startAutoplay()` / `stopAutoplay()` control the timer from JS (start is a no-op unless `autoplay` is set). The items list switches `aria-live` off while autoplay runs.

### Events & Navigation API

`z-slider:change` fires on every navigation with `index`, `previousIndex`, `slide`, `value`, and `dir`; `before-change`/`before-show`/`before-hide` are cancelable. `show(target)` accepts an index, `next`/`previous`/`first`/`last`, or a slide's `data-value`/id. The log and buttons are demo-only markup.

```html
<div class="display-flex gap-2">
  <button type="button" class="z-button z-button-small" id="sl-show">show(2)</button>
  <button type="button" class="z-button z-button-small" id="sl-next">next()</button>
  <button type="button" class="z-button z-button-small" id="sl-prev">previous()</button>
</div>

<z-slider id="sl-api">
  <div class="z-slider-items" style="gap: 1rem">
    <div class="z-card z-card-body" style="min-width: 14rem" data-value="intro">Intro</div>
    <div class="z-card z-card-body" style="min-width: 14rem" data-value="details">Details</div>
    <div class="z-card z-card-body" style="min-width: 14rem" data-value="pricing">Pricing</div>
    <div class="z-card z-card-body" style="min-width: 14rem" data-value="faq">FAQ</div>
  </div>
</z-slider>
```

```js
const sl = document.querySelector('#carousel');

await sl.show('pricing'); // data-value, id, index, or first/last/next/previous
await sl.next();
await sl.previous();
sl.index(); // active index
sl.count(); // slide count
sl.refresh(); // after content changes
sl.startAutoplay();
sl.stopAutoplay();

sl.addEventListener('z-slider:before-change', (event) => {
  if (isLocked(event.detail.slide)) event.preventDefault();
});
```

> **Note:** `index()` and `count()` report state; `refresh()` re-measures after content changes. `duration`/`velocity`/`easing` tune the transition; `no-drag` disables pointer dragging.

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `sets` | `boolean` | `false` | — | Navigates by viewport-wide sets of items instead of one item at a time; snap points land on set anchors. |
| `center` | `boolean` | `false` | — | Centers the active item in the viewport instead of aligning it to the start. |
| `active-mode` | `'all' \| 'first'` | `'all'` | — | Which visible items get the active class: `all` visible items (default) or only the `first`. |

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
| `active` | `z-active` | ✓ | — | Class applied to active slides and nav controls (default `z-active`). |
| `dragging` | `z-dragging` | ✓ | — | Class applied to the items list while a pointer drag is in progress (default `z-dragging`). |
| `next` | — | ✓ | — | Marker part for the next-arrow control (`data-part="next"`). |
| `previous` | — | ✓ | — | Marker part for the previous-arrow control (`data-part="previous"`). |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-slider:before-change` | ✓ | `Record<string, unknown>` | Cancelable; fires before the active slide changes. Detail carries `index`, `previousIndex`, `slide`, `previousSlide`, `value`, and `dir`. |
| `z-slider:before-hide` | ✓ | `Record<string, unknown>` | Cancelable; fires before the outgoing slide hides, with the same detail as `before-change`. |
| `z-slider:before-show` | ✓ | `Record<string, unknown>` | Cancelable; fires before the incoming slide shows, with the same detail as `before-change`. |
| `z-slider:change` | — | `Record<string, unknown>` | Fires when the active slide changes, with the same detail as `before-change`. |
| `z-slider:hidden` | — | `Record<string, unknown>` | Fires after the outgoing slide's transition completes. |
| `z-slider:hide` | — | `Record<string, unknown>` | Fires when the outgoing slide starts hiding. |
| `z-slider:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |
| `z-slider:show` | — | `Record<string, unknown>` | Fires when the incoming slide starts showing. |
| `z-slider:shown` | — | `Record<string, unknown>` | Fires after the incoming slide's transition completes. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `count()` | — | `number` | Returns the number of slides. |
| `index()` | — | `number` | Returns the current active index. |
| `next()` | `animate?: boolean = true` | `Promise<boolean>` | Advances to the next slide (wraps unless `finite`); resolves to whether the index changed. |
| `previous()` | `animate?: boolean = true` | `Promise<boolean>` | Moves to the previous slide (wraps unless `finite`); resolves to whether the index changed. |
| `refresh()` | — | `void` | Re-measures the track and re-initializes navigation, autoplay, and observers. |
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
| `.z-dragging` | `state` | `.z-slider` | State class on the track during a drag; disables snap and smooth scrolling. |
| `.z-slider` | `root` | `z-slider` | Root class, also styled on the `z-slider` host. |
| `.z-slider-container` | `element` | `.z-slider` | Optional outer wrapper clipping the track. |
| `.z-slider-items` | `element` | `.z-slider` | The scrollable, scroll-snapping track holding the slides. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowLeft` / `ArrowRight` | Previous/next slide (direction flips in RTL). | — |
| `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` / `Home` / `End` | Move within a nav tablist; Home/End jump to the first/last slide. | Focus is inside a `.z-slider-nav` list. |

## Accessibility

> The host is a `role="region"` with `aria-roledescription="carousel"`; slides are `tabpanel`s (with nav) or `group`s labeled `n of total`.

> Nav lists become `role="tablist"` with roving tabindex; arrow controls get `aria-controls` and localized labels.

> The items list is `aria-live="polite"`, switched to `off` while autoplay runs.

## Notes

- The track is `.z-slider-items` (or `[data-part="items"]` / `[data-part="list"]`); nav is `.z-slider-nav` (or `[data-part="nav"]`).
- Nav controls target slides with `data-slider-item="<index|value>"`; `data-slider-ignore` excludes a child from the slide list.
- Looping reorders slides with CSS `order` and scroll compensation, so the DOM order (and tab order) stays canonical; `finite` disables it.
- Drag navigation suppresses the follow-up click and ignores interactive content (buttons, inputs, `[data-no-drag]`, …).
- Slide videos with `data-autoplay` play while active; others pause unless `data-keep-playing` is set.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Slideshow](https://0build.dev/docs/components/slideshow.md)
- [Switcher](https://0build.dev/docs/components/switcher.md)
