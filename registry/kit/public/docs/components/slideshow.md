# Slideshow (`<z-slideshow>`)

> Full-width deck carousel with slide/fade/scale/pull/push transitions, aspect-ratio sizing, drag/swipe, and autoplay.

- **Kind:** controller
- **Category:** navigation
- **Inherits:** `CarouselBase`, `Controller`, `Base`

## Examples

### Usage

Add an image in the background of each slide. The legacy `data-z-cover` (Cover component) is retired in 0.8 — the cover sizing is applied inline (`object-fit: cover`). Images use `loading="lazy"`; the slideshow removes it from adjacent slides.

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

### Animations

By default the slideshow uses a `slide` animation. Set `animation` to `fade`, `scale`, `pull` or `push` for a different transition.

```html
<div class="display-grid grid-cols gap md:grid-cols" style="--grid-cols: 1; --gap: 4; --md-grid-cols: 2">
  <div>
    <div class="z-h3 mb" style="--mb: 4">Slide</div>

    <z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
    </z-slideshow>
  </div>
  <div>
    <div class="z-h3 mb" style="--mb: 4">Fade</div>

    <z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="fade">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
    </z-slideshow>
  </div>
  <div>
    <div class="z-h3 my" style="--my: 4">Scale</div>

    <z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="scale">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
    </z-slideshow>
  </div>
  <div>
    <div class="z-h3 my" style="--my: 4">Pull</div>

    <z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="pull">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
    </z-slideshow>
  </div>
  <div>
    <div class="z-h3 my" style="--my: 4">Push</div>

    <z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="push">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
    </z-slideshow>
  </div>
</div>
```

```html
<z-slideshow animation="fade">
  <!-- ... -->
</z-slideshow>
```

### Autoplay

Add `autoplay` to activate autoplay; set the interval with `autoplay-interval` (ms). Autoplay pauses while hovered or focused; `no-pause-on-hover` keeps it running under the pointer (0.8 inversion of the legacy `pause-on-hover`).

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" autoplay autoplay-interval="6000">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

```html
<z-slideshow autoplay autoplay-interval="6000">
  <!-- ... -->
</z-slideshow>
```

### Infinite Scrolling

By default, infinite scrolling is enabled. To disable this behavior, add `finite`.

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" finite>
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

```html
<z-slideshow finite>
  <!-- ... -->
</z-slideshow>
```

### Ratio

The slideshow takes the full width of its parent; the height adapts to the defined ratio. Change the default 16:9 with `ratio` — it is recommended to use the same ratio as the background images (e.g. their width and height, `1600:1200`).

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" ratio="7:3" animation="push">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

```html
<z-slideshow ratio="7:3">
  <!-- ... -->
</z-slideshow>
```

### Min/Max Height

By default the slideshow height adopts the defined ratio. A minimum or maximum height can be set with `min-height` and `max-height` (bare numbers are pixels).

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" min-height="300" max-height="600" animation="push">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

```html
<z-slideshow min-height="300" max-height="600">
  <!-- ... -->
</z-slideshow>
```

### Navigation

Use `data-slideshow-item` to target slides by index, or `next`/`previous`; controls must be inside the host. An empty `.z-slideshow-nav` list generates its items automatically — a useful shortcut with `.z-dotnav`. Slidenav, dotnav and thumbnav classes style the navigation.

```html
<z-slideshow animation="push">
  <div class="z-visible-toggle z-position-relative" tabindex="-1">
    <div class="z-slideshow-items">
      <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
      <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
  </div>

  <ul class="z-slideshow-nav z-dotnav mt justify-center" style="--mt: 4"></ul>
</z-slideshow>
```

```html
<z-slideshow>
  <div class="z-slideshow-items">
    <!-- ... -->
  </div>
  <ul class="z-slideshow-nav z-dotnav"></ul>
</z-slideshow>
```

### Videos

The slideshow is not restricted to images. Videos are muted and play automatically, pausing whenever not visible and resuming once visible again. In 0.8 use `data-autoplay` on a slide video to play while active (and `data-keep-playing` to keep it running across slides); the legacy Cover component sizing is applied inline.

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="push">
  <div class="z-slideshow-items">
    <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
    </div>
    <div>
      <video src="https://yootheme.com/site/images/media/yootheme-pro.mp4" loop muted playsinline style="width: 100%; height: 100%; object-fit: cover"></video>
    </div>
    <div>
      <iframe src="https://www.youtube-nocookie.com/embed/c2pz2mlSfXA?autoplay=1&amp;controls=0&amp;showinfo=0&amp;rel=0&amp;loop=1&amp;modestbranding=1&amp;wmode=transparent&amp;playsinline=1" width="1920" height="1080" allowfullscreen style="width: 100%; height: 100%"></iframe>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

### Ken Burns Effect

To add a Ken Burns effect, wrap the image with a `div` and add `.z-position-cover` and `.z-animation-kenburns`. Apply `.z-animation-reverse` or one of the `.z-transform-origin-*` classes to modify the effect.

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="push">
  <div class="z-slideshow-items">
    <div>
      <div class="z-animation-kenburns z-animation-reverse z-position-cover z-transform-origin-center-left">
        <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>
    <div>
      <div class="z-animation-kenburns z-animation-reverse z-position-cover z-transform-origin-top-right">
        <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>
    <div>
      <div class="z-animation-kenburns z-animation-reverse z-position-cover z-transform-origin-bottom-left">
        <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

### Content Overlays

Add content overlays using the position classes (`.z-position-center`, `.z-position-bottom`, `.z-position-bottom-right` etc.). They allow you to place the content anywhere inside the slide.

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="push">
  <div class="z-slideshow-items">
    <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-center z-position-small text-center color" style="--color: var(--color-white)">
        <h3 class="z-h3">Center</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-bottom z-position-md py text-center color" style="--py: 4; --color: var(--color-white)">
        <h3 class="z-h3">Bottom</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-bottom bg/o py text-center color" style="--bg: var(--color-black); --bg-o: 80%; --py: 4; --color: var(--color-white)">
        <h3 class="z-h3">Overlay Bottom</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-bottom-right z-position-small bg/o p" style="--bg: var(--color-white); --bg-o: 80%; --p: 4">
        <h3 class="z-h3">Overlay Bottom Right</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet.</p>
      </div>
    </div>
  </div>

  <div class="z-light">
  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
  </div>
</z-slideshow>
```

### Content Transitions

Transition classes (`.z-transition-slide-bottom`, `.z-transition-slide-right` etc.) play inside slides, independently after the slideshow animation.

```html
<z-slideshow class="z-visible-toggle z-position-relative" tabindex="-1" animation="fade">
  <div class="z-slideshow-items">
    <div>
      <img src="https://picsum.photos/id/1015/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-bottom z-transition-slide-bottom bg/o py text-center color" style="--bg: var(--color-black); --bg-o: 80%; --py: 4; --color: var(--color-white)">
        <h3 class="z-h3">Bottom</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div>
      <img src="https://picsum.photos/id/1016/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-bottom z-transition-slide-bottom bg/o py text-center color" style="--bg: var(--color-black); --bg-o: 80%; --py: 4; --color: var(--color-white)">
        <h3 class="z-h3">Bottom</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
    <div>
      <img src="https://picsum.photos/id/1018/1600/900" alt="" style="width: 100%; height: 100%; object-fit: cover">
      <div class="z-position-right z-transition-slide-right w bg/o p text-center color" style="--w: 80; --bg: var(--color-black); --bg-o: 80%; --p: 4; --color: var(--color-black)">
        <h3 class="z-h3">Left</h3>
        <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slideshow-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slideshow-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slideshow>
```

> **Warning:** Flagged: the legacy slideshow auto-triggered transition classes inside slides; this behavior is not in the extracted 0.8 API. The markup is lifted verbatim for inspection — verify at audit whether the transitions activate.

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
