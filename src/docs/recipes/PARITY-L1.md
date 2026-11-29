# Parity Log — Batch L1 (controllers first)

Near-1:1 lift of the legacy demos; only the JS/engine API rewired. Utilities, classes,
inline styles, dimensions and structure preserved verbatim — **nothing was dropped from the
CSS between 0.7 and 0.8** (user correction 2026-12-01); only the JS/engine API changes.
This log covers all of **L1: slider, slideshow, sortable, filter, sticky, scrollspy**.

## Rewired (engine API only)

| Legacy | 0.8 |
| --- | --- |
| `<div data-z-slider>` / `data-z-slideshow` | `<z-slider>` / `<z-slideshow>` host (wrapper classes kept on host) |
| option strings (`center: true`, `animation: fade`, `ratio: 7:3`, `min-height: 300`, …) | attributes (`center`, `animation="fade"`, `ratio="7:3"`, `min-height="300"`, …) |
| `pause-on-hover: true` (default) | inverted `no-pause-on-hover` (0.8 pauses by default) |
| `data-z-slider-item` / `data-z-slideshow-item` | `data-slider-item` / `data-slideshow-item` (`previous`/`next`/index supported) |
| `data-z-slidenav-previous` / `-next` (auto icon injection) | `.z-slidenav` class + `<z-icon icon="chevron-left/right">` (slidenav is CSS-only in 0.8; L1 lifted with inline svg — retrofit to `<z-icon>` on request) |
| `data-z-cover` (Cover component) | inline `width/height: 100%; object-fit: cover` (Cover engine not in 0.8; CSS unaffected) |
| `/images/*.jpg` (assets gone from both repos) | `picsum.photos` fixed IDs at the original dimensions (400×600 slider, 1600×900 slideshow, 1800×1200 card media) |
| bare `href` | `href="#"` |

## Flagged — unsupported by the 0.8 engine (markup lifted verbatim for inspection)

- **slider `clsActivated: z-transition-active`** (Content Transitions auto-activation) — not
  in the 0.8 slider API. `slider/13-content-transitions` lifted without the option.
- **slideshow transition auto-trigger inside slides** (Content Transitions) — not in the
  extracted 0.8 API. `slideshow/11-content-transitions` lifted verbatim; verify at audit.
- ~~**`.z-slider-container-offset`** — absent from 0.8 CSS~~ **RETRACTED (2026-12-01, user):**
  nothing was dropped from the CSS between 0.7 and 0.8; the class works. The notes in
  `slider/02-container` and `slider/10-card` are stale (retrofit on request). Likewise the
  earlier "retired utilities/tokens" claim (`[w]`, `ml`, `pl`, `color`, `z-visible-toggle`,
  `z-hidden-hover`, `--color-white`) was false — all preserved verbatim, as the recipes already do.

## Dropped — engine retired (no 0.8 equivalent)

- slider **Parallax animation** (`parallax: true`).
- slider **Content parallax** (`data-z-parallax`).
- slideshow **Parallax animation** (`parallax: true`).
- slideshow **Content parallax** (`data-z-slideshow-parallax`).
- slideshow **Advanced effects** (parallax-based).

## Preserved verbatim (not rewired)

`[w]`/`sm:[w]`/`md:[w]`, `ml`/`pl`, `color`/`bg/o`/`p`/`mt`/`my`/`mb`/`py`/`w` utilities and
their CSS variables; `z-visible-toggle`/`z-hidden-hover`; `z-position-*`; `z-transition-*`;
`z-animation-kenburns`/`z-animation-reverse`; `z-transform-origin-*`; `z-light`; `z-panel`;
`display-grid`/`grid-cols`/`gap`/`md:grid-cols`; `z-card*`; `z-h1`/`z-h3`; `z-dotnav`;
`z-slider-nav`/`z-slideshow-nav`; `tabindex`. Remote video/iframe URLs kept as in the legacy
demos (yootheme-pro.mp4, youtube-nocookie embed).

## Recipe coverage

- **slider (13):** 01-usage, 02-container, 03-gap, 04-center, 05-autoplay, 06-finite,
  07-sets, 08-navigation, 09-navigation-outside, 10-card, 11-content-overlays,
  12-toggle-hover, 13-content-transitions.
- **slideshow (11):** 01-usage, 02-animations, 03-autoplay, 04-finite, 05-ratio,
  06-min-max-height, 07-navigation, 08-videos, 09-ken-burns, 10-content-overlays,
  11-content-transitions.

---

# L1 continuation — sortable / filter / sticky / scrollspy

Same lift rule: only the JS/engine API rewired; every class, utility, CSS token, inline
style, dimension and structure preserved verbatim (all 0.7 CSS survives in 0.8). Icons use
`<z-icon>` (the legacy sortable/filter demos already did); no raw `<svg>` injected.

## Rewired (engine API only)

| Legacy | 0.8 |
| --- | --- |
| `<ul data-z-sortable="…">` / `<div data-z-sortable="…">` | `<z-sortable>` host; a single `ul`/`ol` child is auto-managed, other containers marked `data-sortable-target` |
| sortable `handle: SEL` / `group: NAME` | `handle="SEL"` / `group="NAME"` |
| sortable `cls-custom: CLS` (ghost class) | `cls="drag: CLS"` (drag-clone styling part) |
| `<div data-z-filter="target: SEL; animation: fade">` | `<z-filter target="SEL" animation="fade">` host |
| `data-z-filter-control` (selector or `filter:/group:/sort:/order:` option string) | `data-filter-control` (same value syntax kept verbatim) |
| `<div data-z-sticky="start: …; end: …; offset: …">` | `<z-sticky start="…" end="…" offset="…">` host (visual classes kept on host) |
| sticky `show-on-up: true` / `overflow-flip: true` | boolean `show-on-up` / `overflow-flip` |
| sticky `animation: z-animation-slide-top` | `animation="z-animation-slide-top"` (preset passes the class through unchanged) |
| `<div data-z-scrollspy="cls: z-animation-…; repeat: true">` | `<z-scrollspy animation="z-animation-…" repeat>` host |
| scrollspy `target:` / `delay:` on a container | `target="…"` / `delay="…"` on the container host |
| `data-z-scrollspy-class` | `data-scrollspy-class` |
| `data-z-scrollspy-nav="closest: li; scroll: true"` | `<z-scrollspy nav closest="li" scroll>` |

## Flagged — unsupported by the 0.8 engine

- **Masonry grid layout (`data-z-grid="masonry: true"`)** — no grid/masonry engine in 0.8.
  Affects `filter/06-multiple-filters`, `filter/07-groups`, `filter/09-masonry-grid`. The
  wiring was removed; items keep their `--h` heights and the `display-grid` classes and
  render in a normal grid. Filtering/sorting unchanged. Each recipe carries a warning note.
- **Margin component (`z-margin` attribute on the filter subnav lists)** — no margin engine
  in 0.8; the dead attribute was removed (subnav spacing comes from its own CSS).

## Dropped — engine retired (no 0.8 equivalent)

- None beyond the masonry/margin wiring above (the filter demos themselves are kept).

## Notes

- **scrollspy/04-nav** has no full legacy demo (the legacy page used its own fixed side nav),
  so it is a minimal facts-driven example: a `z-nav` whose links target three section IDs.
- Sticky/scrollspy demos are page-scroll driven exactly like the legacy pages; sticky demos
  stay bounded by `end="!.h"` so they release after their placeholder.

## Recipe coverage

- **sortable (4):** 01-usage, 02-handle, 03-group, 04-custom-class.
- **filter (9):** 01-usage, 02-animations, 03-active-state, 04-reset-filter, 05-metadata,
  06-multiple-filters, 07-groups, 08-sorting, 09-masonry-grid.
- **sticky (10):** 01-usage, 02-position, 03-start, 04-end, 05-offset, 06-animation,
  07-show-on-up, 08-responsive, 09-oversized, 10-overflow-flip.
- **scrollspy (4):** 01-usage, 02-groups, 03-per-target-cls, 04-nav.
