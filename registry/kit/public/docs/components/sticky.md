# Sticky (`<z-sticky>`)

> Sticks an element to the viewport edge on scroll, with start/end boundaries, show-on-up reveal, overflow handling, and native-sticky fallback.

- **Kind:** controller
- **Category:** layout
- **Inherits:** `Controller`, `Base`

## Examples

### Usage

To create an element that remains at the top of the viewport when scrolling down the site, wrap it in `<z-sticky>`. Scroll the page to see it stick and release.

> **Note:** The example elements are bounded by `end="!.h"` (the nearest `.h` placeholder), so they only stick until you scroll past their container and disappear afterwards — this keeps the demos from cluttering the screen.

```html
<div class="z-placeholder h" style="--h: 80">
  <z-sticky
    class="z-position-z-index bg/o color p text-center"
    style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    end="!.h"
    offset="80"
  >
    Stick to the top
  </z-sticky>
</div>
```

```html
<z-sticky>
  <!-- ... -->
</z-sticky>
```

### Position

By default, the element sticks to the top of the viewport. Set `position="bottom"` to stick it to the bottom of the viewport.

```html
<div class="z-placeholder h" style="--h: 80">
  <z-sticky
    class="z-position-z-index bg/o color p text-center"
    style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    position="bottom"
    end="!.h"
  >
    Stick to the bottom
  </z-sticky>
</div>
```

```html
<z-sticky position="bottom">
  <!-- ... -->
</z-sticky>
```

### Start

To apply an offset to when the element should start being sticky, set `start`. The value can be in vh, % and px and supports basic mathematics (+ and -). The default `0` means the element's top border and the viewport's top border intersect. A CSS selector sets start to the selected element's edge; `!selector` targets the nearest matching ancestor.

```html
<div class="z-placeholder h" style="--h: 80">
  <div
    class="display-grid grid-cols gap sm:grid-cols"
    style="--grid-cols: 1; --gap: 4; --sm-grid-cols: 4"
  >
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        start="200"
        end="!.h"
        offset="80"
      >
        200px
      </z-sticky>
    </div>
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        start="100%"
        end="!.h"
        offset="80"
      >
        100%
      </z-sticky>
    </div>
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        start="20vh"
        end="!.h"
        offset="80"
      >
        20vh
      </z-sticky>
    </div>
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        start="!.h"
        end="!.h + div"
        offset="80"
      >
        Selector
      </z-sticky>
    </div>
  </div>
</div>
<div style="height: 200px"></div>
```

```html
<!-- Sticks after 200px scrolling -->
<z-sticky start="200"></z-sticky>

<!-- Sticks after scrolling the element's height -->
<z-sticky start="100%"></z-sticky>

<!-- Sticks after 20vh scrolling -->
<z-sticky start="20vh"></z-sticky>

<!-- Sticks after the top of the selected element -->
<div id="my-id">
  <z-sticky start="#my-id"></z-sticky>
</div>
```

### End

To apply an offset to when the element should stop being sticky, set `end`. The value can be in vh, % and px and supports basic mathematics (+ and -). A CSS selector sets the end to the selected element's bottom edge. `false` makes the element stick until the end of the page; `true` selects the parent element.

```html
<div class="z-placeholder h" style="--h: 80">
  <div
    class="display-grid grid-cols gap sm:grid-cols"
    style="--grid-cols: 1; --gap: 4; --sm-grid-cols: 4"
  >
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        end="200"
        offset="80"
      >
        200px
      </z-sticky>
    </div>
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        end="100%"
        offset="80"
      >
        100%
      </z-sticky>
    </div>
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        end="20vh"
        offset="80"
      >
        20vh
      </z-sticky>
    </div>
    <div>
      <z-sticky
        class="z-position-z-index bg/o color p text-center"
        style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
        end="!.h"
        offset="80"
      >
        Selector
      </z-sticky>
    </div>
  </div>
</div>
```

```html
<!-- Sticks until 200px scrolling -->
<z-sticky end="200"></z-sticky>

<!-- Sticks until scrolling the element's height -->
<z-sticky end="100%"></z-sticky>

<!-- Sticks until 20vh scrolling -->
<z-sticky end="20vh"></z-sticky>

<!-- Sticks until the bottom of the selected element -->
<z-sticky end="#my-id"></z-sticky>
<div id="my-id"></div>

<!-- Sticks until the bottom of its parent container -->
<div>
  <z-sticky end="true"></z-sticky>
</div>
```

### Offset

To set an offset to the viewport's edge when the element is sticky, set `offset`. The value can be in vh, % and px and supports basic mathematics (+ and -).

```html
<div class="z-placeholder h" style="--h: 80">
  <z-sticky
    class="z-position-z-index bg/o color p text-center"
    style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    end="!.h"
    offset="200"
  >
    Stick 200px below the top
  </z-sticky>
</div>
```

```html
<z-sticky offset="200">
  <!-- ... -->
</z-sticky>
```

### Animation

Add an animation from the Animation component in order to have the sticky element reappear smoothly if a start offset is set. The `animation` attribute accepts a preset (e.g. `slide-top`) or a `z-animation-*` class.

```html
<div class="z-placeholder h" style="--h: 80">
  <z-sticky
    class="z-position-z-index bg/o color p text-center"
    style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    start="200"
    end="!.h"
    offset="80"
    animation="z-animation-slide-top"
  >
    Animation Slide Top
  </z-sticky>
</div>
```

```html
<z-sticky start="200" animation="z-animation-slide-top">
  <!-- ... -->
</z-sticky>
```

### Show On Up

You can make the sticky element show only when scrolling up to save space. Together with an animation, this makes for a very smooth experience.

```html
<div class="z-placeholder h" style="--h: 80">
  <z-sticky
    class="z-position-z-index bg/o color p text-center"
    style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    end="!.h"
    offset="80"
    show-on-up
    animation="z-animation-slide-top"
  >
    Slide in on scroll up
  </z-sticky>
</div>
```

```html
<z-sticky show-on-up>
  <!-- ... -->
</z-sticky>
```

### Responsive

It's possible to disable the sticky behavior for different device widths by applying the `media` attribute and adding the appropriate viewport width — a number in pixels (e.g. `640`), a breakpoint shorthand (e.g. `md`), or any valid media query. The element will be sticky from the specified viewport width upwards, but not below.

```html
<div class="z-placeholder h" style="--h: 80">
  <z-sticky
    class="z-position-z-index bg/o color p text-center"
    style="--bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f); --p: 4"
    end="!.h"
    offset="80"
    media="640"
  >
    Only be sticky on viewports larger than 640px.
  </z-sticky>
</div>
```

```html
<z-sticky media="640">
  <!-- ... -->
</z-sticky>
```

### Oversized Content

Sticky content that is larger than the viewport will scroll down and stick to the bottom of the viewport. Changing the scroll direction will immediately scroll the sticky content up and change the sticky behavior to stick to the top of the viewport. Scrolling down will change the behavior again.

```html
<div
  id="js-oversized"
  class="display-grid grid-cols gap"
  style="--grid-cols: 2; --gap: 4"
>
  <div>
    <z-sticky class="z-position-z-index" end="#js-oversized" offset="80">
      <h3 class="z-h3">Sticky 1</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Sticky 2</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Sticky 3</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Sticky 4</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Sticky 5</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>
    </z-sticky>
  </div>
  <div>
    <div class="z-background-muted">
      <h3 class="z-h3">Headline 1</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 2</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 3</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 4</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 5</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 6</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 7</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>

      <h3 class="z-h3 mt" style="--mt: 4">Headline 8</h3>

      <p class="z-paragraph">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>
    </div>
  </div>
</div>
```

### Overflow Flip

The `overflow-flip` option disables the sticky behavior for oversized content. Instead, it only flips the sticky position if the element is larger than the viewport. Changing the scroll direction will not affect the sticky position. Together with the `start` and `end` options, two nice sticky effects can be achieved: cover an element by following content or reveal it by previous content.

```html
<div class="z-position-relative z-position-z-index-zero">
  <z-sticky
    class="z-position-z-index-negative display-flex h items-center justify-center bg color text-center"
    style="--h: 80; --bg: var(--z-primary); --color: var(--z-primary-f)"
    overflow-flip
    end="100%"
    offset="80"
  >
    overflow-flip: true<br />
    end: 100%
  </z-sticky>
  <div
    class="z-position-z-index-negative display-flex h items-center justify-center bg/o color text-center"
    style="--h: 80; --bg: var(--z-muted); --bg-o: var(--z-muted-o); --color: var(--z-muted-f)"
  >
    Cover previous section.<br />Reveal next section.
  </div>
  <z-sticky
    class="z-position-z-index-negative display-flex h items-center justify-center bg color text-center"
    style="--h: 80; --bg: var(--z-primary); --color: var(--z-primary-f)"
    position="bottom"
    overflow-flip
    start="-100%"
    end="0"
  >
    position: bottom<br />
    overflow-flip: true<br />
    start: -100%<br />
    end: 0
  </z-sticky>
</div>
```

```html
<!-- Section will be covered by the next section -->
<z-sticky overflow-flip end="100%"></z-sticky>

<div>Some section.</div>

<!-- Section will be revealed by the previous section -->
<z-sticky position="bottom" overflow-flip start="-100%" end="0"></z-sticky>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `position` | `'top' \| 'bottom'` | `'top'` | — | Edge the element sticks to: `top` once scrolled past its natural position, or `bottom` of the viewport. |
| `offset` | `string` | `'0'` | — | Distance from the sticking edge. Accepts a length (`px`, `rem`, `em`, viewport units, or `%` of the viewport height), a CSS selector whose visible height is used, `selector + length` / `selector - length`, or `!selector` for the nearest matching ancestor. |
| `offset-end` | `string` | `'0'` | — | Distance from the opposite edge, used when computing overflow and the bottom sticking position; accepts the same syntax as `offset`. |
| `start` | `string` | `''` | — | Scroll boundary where sticking begins: a length past the natural position (`%` of the element height), `true`/`parent` for the parent's inner bottom edge, or a selector for an element's edge. |
| `end` | `string` | `''` | — | Scroll boundary where sticking stops: empty/`true`/`parent` for the parent's inner bottom, `false`/`none` for the document end, a length past the element, or a selector for an element's bottom edge. |
| `show-on-up` | `boolean` | `false` | — | Only sticks while scrolling up; scrolling down hides the fixed element, playing the leave animation when `animation` is set. |
| `overflow-flip` | `boolean` | `false` | — | When the element is taller than the viewport, flips it to stick from the opposite edge so its far end stays reachable instead of scrolling the overflow. |
| `animation` | `string` | `''` | — | Animation preset played when the fixed element enters or leaves (with `show-on-up`, or when scrolling below its natural position). |
| `duration` | `number` | `150` | — | Animation duration in milliseconds; non-finite or negative values fall back to 150. |
| `media` | `string` | `''` | — | Media query that enables sticking; accepts a full query, a breakpoint shorthand (`sm`, `md`, `lg`, `xl`, `2xl`), or a bare pixel number. When it stops matching, the element returns to its natural position and is marked inactive. |
| `target-offset` | `string` | `''` | — | Enables hash-navigation compensation: after jumping to an anchor, scrolls back so the sticky element does not cover the target. `true` adds no extra gap, a length adds clearance, and `false` disables it. |
| `sel-target` | `string` | `''` | — | CSS selector for a descendant that receives the active/inactive classes instead of the host. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `active`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `active` | `z-active` | ✓ | — | Class applied while the element is sticking (or to `sel-target`); the default `cls` target for this component. |
| `below` | `z-sticky-below` | ✓ | — | Class applied once the page has scrolled past the element's natural position. |
| `fixed` | `z-sticky-fixed` | ✓ | — | Class applied while the element is `position: fixed` rather than native sticky. |
| `inactive` | — | ✓ | — | Class applied while the element is not sticking; empty by default. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-sticky:active` | — | `{ fixed: boolean; below: boolean; scroll: number; target: HTMLElement }` | Fires when the element starts sticking. Detail carries `fixed`, `below`, `scroll`, and `target`. |
| `z-sticky:change` | — | `{ active: boolean; fixed: boolean; below: boolean; scroll: number; target: HTMLElement }` | Fires on any active-state change; detail adds an `active` boolean to the `fixed`, `below`, `scroll`, and `target` fields. |
| `z-sticky:inactive` | — | `{ fixed: boolean; below: boolean; scroll: number; target: HTMLElement }` | Fires when the element stops sticking, with the same detail shape as `active`. |
| `z-sticky:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `isActive()` | — | `boolean` | Returns whether the element is currently sticking. |
| `isBelow()` | — | `boolean` | Returns whether the page has scrolled past the element's natural position. |
| `isFixed()` | — | `boolean` | Returns whether the element is currently `position: fixed` (as opposed to native sticky or static). |
| `refresh()` | — | `void` | Re-measures the element and viewport and re-syncs the sticky state. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-sticky` | `root` | `z-sticky` | Root class for a sticky element, also styled on the `z-sticky` host; creates the positioning and stacking context. |
| `.z-sticky-fixed` | `state` | `.z-sticky` | State class applied while the element is fixed; zeroes its margin so the fixed position matches the layout slot. |
| `.z-sticky-placeholder` | `element` | `.z-sticky` | Spacer inserted after the element while it is fixed to preserve the layout slot; pointer events are disabled so content beneath stays clickable. |

## Accessibility

> The layout placeholder is marked `aria-hidden="true"` and `hidden` when not in use, so assistive technology ignores it.

## Notes

- Uses native `position: sticky` when possible (top position, no `show-on-up`, no animation, default end, and no overflow-clipping ancestor); otherwise it fixes the element and inserts a placeholder.
- When the element is taller than the viewport, scrolling accumulates overflow so both ends stay reachable.
- A sticky element only sticks within its parent's box; the default `end` boundary is the parent's inner bottom edge.

## Guides

- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)

## Related

- [Scrollspy](https://0build.dev/docs/components/scrollspy.md)
