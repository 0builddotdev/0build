# Slider (`<z-slider>`)

> Scroll-snap carousel for variable-width items, with drag/swipe, seamless looping, set-based paging, centered mode, and autoplay.

- **Kind:** controller
- **Category:** navigation
- **Inherits:** `CarouselBase`, `Controller`, `Base`

## Examples

### Usage

The slider supports touch swipe and mouse drag. Slides live in `.z-slider-items`; item widths come from width utilities. Images use `loading="lazy"` — the slider removes it from adjacent slides.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1">
  <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="" loading="lazy">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

### Container

The `.z-slider-container` class is responsible for clipping the slider items. By default the host applies it; alternatively add it manually to any element within the slider to control which container clips.

```html
<z-slider>
  <div class="z-slider-container">
    <div class="z-slider-items">
      <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
        <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
        <div class="z-position-center">
          <span class="z-h1 color" style="--color: var(--color-white)">1</span>
        </div>
      </div>
      <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
        <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
        <div class="z-position-center">
          <span class="z-h1 color" style="--color: var(--color-white)">2</span>
        </div>
      </div>
      <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
        <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
        <div class="z-position-center">
          <span class="z-h1 color" style="--color: var(--color-white)">3</span>
        </div>
      </div>
      <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
        <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
        <div class="z-position-center">
          <span class="z-h1 color" style="--color: var(--color-white)">4</span>
        </div>
      </div>
    </div>
  </div>
</z-slider>
```

> **Note:** Flagged: the legacy `.z-slider-container-offset` class (widen the container so box-shadows are not clipped) does not exist in 0.8 — use `center` mode for shadowed content instead.

### Gap

To apply a gap to the slider items, add left padding to each item, then add an equally negative margin on the parent element.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1">
  <div class="z-slider-items ml" style="--ml: -4">
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w] pl" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%; --pl: 4">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

### Center

By default, items of the slider are always aligned to the left. To center the list items, add `center`.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1" center>
  <div class="z-slider-items ml" style="--ml: -4">
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="w pl" style="--w: 33.333%; --pl: 4">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

```html
<z-slider center>
  <!-- ... -->
</z-slider>
```

### Autoplay

To activate autoplay, add `autoplay`. Set the interval between slides with `autoplay-interval` (ms). Autoplay pauses while the slider is hovered or focused; `no-pause-on-hover` keeps it running under the pointer (0.8 inversion of the legacy `pause-on-hover`).

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1" autoplay autoplay-interval="6000">
  <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

```html
<z-slider autoplay autoplay-interval="6000">
  <!-- ... -->
</z-slider>
```

### Infinite Scrolling

By default, infinite scrolling is enabled. To disable this behavior, add `finite`. Boundary controls are hidden and disabled at the ends.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1" finite>
  <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

```html
<z-slider finite>
  <!-- ... -->
</z-slider>
```

### Slide Sets

To loop through a set of slides instead of single items, add `sets`.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1" sets>
  <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

```html
<z-slider sets>
  <!-- ... -->
</z-slider>
```

### Navigation

Use `data-slider-item` to target slides by index, or `next`/`previous` for adjacent slides; controls must be inside the host. An empty `.z-slider-nav` list generates its items automatically — a useful shortcut with `.z-dotnav`. Slidenav, dotnav and thumbnav classes style the navigation.

```html
<z-slider>
  <div class="z-visible-toggle z-position-relative" tabindex="-1">
    <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
  </div>

  <ul class="z-slider-nav z-dotnav mt justify-center" style="--mt: 4"></ul>
</z-slider>
```

```html
<z-slider>
  <div class="z-slider-items">
    <!-- ... -->
  </div>
  <ul class="z-slider-nav z-dotnav"></ul>
</z-slider>
```

### Navigation Outside

Add `.z-position-center-left-out` and `.z-position-center-right-out` to the previous/next navigation. Make sure `.z-slider-container`, which clips the slider items, does not clip the navigation too.

```html
<z-slider>
  <div class="z-position-relative">
    <div class="z-slider-container">
      <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">1</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">2</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">3</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">4</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">5</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">6</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">7</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">8</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">9</span>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <span class="z-h1 color" style="--color: var(--color-white)">10</span>
      </div>
    </div>
      </div>
    </div>

  <a class="z-slidenav z-position-center-left-out z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-position-center-right-out z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
  </div>

  <ul class="z-slider-nav z-dotnav mt justify-center" style="--mt: 4"></ul>
</z-slider>
```

### Card

The slider is not restricted to images. Any content can be used like text, videos, images with text overlays or a Ken Burns effect. Here is an example using the Card component.

```html
<z-slider>
  <div class="z-visible-toggle z-position-relative" tabindex="-1">
    <div class="z-slider-items ml" style="--ml: -4">
    <div class="[w] pl" style="--w: 50%; --pl: 4">
      <div class="z-card">
        <div class="z-card-media-top">
          <img src="https://picsum.photos/id/1015/1800/1200" width="1800" height="1200" alt="">
        </div>
        <div class="z-card-body">
          <h3 class="z-card-title">Headline</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 50%; --pl: 4">
      <div class="z-card">
        <div class="z-card-media-top">
          <img src="https://picsum.photos/id/1016/1800/1200" width="1800" height="1200" alt="">
        </div>
        <div class="z-card-body">
          <h3 class="z-card-title">Headline</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 50%; --pl: 4">
      <div class="z-card">
        <div class="z-card-media-top">
          <img src="https://picsum.photos/id/1018/1800/1200" width="1800" height="1200" alt="">
        </div>
        <div class="z-card-body">
          <h3 class="z-card-title">Headline</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 50%; --pl: 4">
      <div class="z-card">
        <div class="z-card-media-top">
          <img src="https://picsum.photos/id/1019/1800/1200" width="1800" height="1200" alt="">
        </div>
        <div class="z-card-body">
          <h3 class="z-card-title">Headline</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 50%; --pl: 4">
      <div class="z-card">
        <div class="z-card-media-top">
          <img src="https://picsum.photos/id/1020/1800/1200" width="1800" height="1200" alt="">
        </div>
        <div class="z-card-body">
          <h3 class="z-card-title">Headline</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        </div>
      </div>
    </div>
    </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
  </div>

  <ul class="z-slider-nav z-dotnav mt justify-center" style="--mt: 4"></ul>
</z-slider>
```

> **Note:** Flagged: the legacy `.z-slider-container-offset` class (prevent box-shadow clipping) does not exist in 0.8 — use `center` mode for content items with a box shadow.

### Content Overlays

Add content overlays using the position classes (`.z-position-center` etc.). They allow you to place the content anywhere inside the slide.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1">
  <div class="z-slider-items">
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">1</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">2</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">3</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">4</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">5</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">6</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">7</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">8</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">9</h1>
      </div>
    </div>
    <div class="[w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-position-center">
        <h1 class="z-h1 color" style="--color: var(--color-white)">10</h1>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

### Toggle on Hover

To toggle transitions on hover, use the `.z-transition-toggle` class and `tabindex="0"`. This triggers the transition when the element is hovered or focused.

```html
<z-slider>
  <div class="z-slider-items">
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">1</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">2</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">3</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">4</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">5</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1015/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">6</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1016/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">7</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1018/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">8</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1019/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">9</h1>
      </div>
    </div>
    <div class="z-transition-toggle [w] sm:[w] md:[w]" style="--w: 50%; --sm-w: 33.3333%; --md-w: 25%" tabindex="0">
      <img src="https://picsum.photos/id/1020/400/600" width="400" height="600" alt="">
      <div class="z-panel z-position-center">
        <h1 class="z-transition-slide-bottom-small z-h1 color" style="--color: var(--color-white)">10</h1>
      </div>
    </div>
  </div>

  <ul class="z-slider-nav z-dotnav mt justify-center" style="--mt: 4"></ul>
</z-slider>
```

### Content Transitions

Transition classes (`.z-transition-slide-bottom` etc.) play inside slides. The legacy `clsActivated: z-transition-active` option auto-triggered them after the slider animation.

```html
<z-slider class="z-visible-toggle z-position-relative" tabindex="-1" center>
  <div class="z-slider-items ml" style="--ml: -4">
    <div class="[w] pl" style="--w: 75%; --pl: 4">
      <div class="relative">
        <img src="https://picsum.photos/id/1015/1800/1200" width="1800" height="1200" alt="">
        <div class="z-position-bottom z-transition-slide-bottom bg/o p text-center color" style="--bg: var(--color-black); --bg-o: 80%; --color: var(--color-white); --p: 4">
          <h3 class="z-h3">Bottom</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 75%; --pl: 4">
      <div class="relative">
        <img src="https://picsum.photos/id/1016/1800/1200" width="1800" height="1200" alt="">
        <div class="z-position-bottom z-transition-slide-bottom bg/o p text-center color" style="--bg: var(--color-black); --bg-o: 80%; --color: var(--color-white); --p: 4">
          <h3 class="z-h3">Bottom</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 75%; --pl: 4">
      <div class="relative">
        <img src="https://picsum.photos/id/1018/1800/1200" width="1800" height="1200" alt="">
        <div class="z-position-bottom z-transition-slide-bottom bg/o p text-center color" style="--bg: var(--color-black); --bg-o: 80%; --color: var(--color-white); --p: 4">
          <h3 class="z-h3">Bottom</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 75%; --pl: 4">
      <div class="relative">
        <img src="https://picsum.photos/id/1019/1800/1200" width="1800" height="1200" alt="">
        <div class="z-position-bottom z-transition-slide-bottom bg/o p text-center color" style="--bg: var(--color-black); --bg-o: 80%; --color: var(--color-white); --p: 4">
          <h3 class="z-h3">Bottom</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </div>
    </div>
    <div class="[w] pl" style="--w: 75%; --pl: 4">
      <div class="relative">
        <img src="https://picsum.photos/id/1020/1800/1200" width="1800" height="1200" alt="">
        <div class="z-position-bottom z-transition-slide-bottom bg/o p text-center color" style="--bg: var(--color-black); --bg-o: 80%; --color: var(--color-white); --p: 4">
          <h3 class="z-h3">Bottom</h3>
          <p class="mt" style="--mt: 4">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </div>
    </div>
  </div>

  <a class="z-slidenav z-hidden-hover z-position-center-left z-position-small" href="#" data-slider-item="previous" aria-label="Previous slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
  </a>
  <a class="z-slidenav z-hidden-hover z-position-center-right z-position-small" href="#" data-slider-item="next" aria-label="Next slide">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
  </a>
</z-slider>
```

> **Warning:** Flagged: `clsActivated` is not in the 0.8 slider API — the automatic transition activation is unsupported. The markup is lifted verbatim for inspection; the transition classes remain available for manual composition.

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
