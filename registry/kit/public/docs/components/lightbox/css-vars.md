# Lightbox — CSS Variables

> Part of the [Lightbox](https://next.0build.dev/docs/components/lightbox.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-lightbox-bg` | `var(--z-bg)` | `.z-lightbox` | `background-color` | Overlay base color, mixed with transparency using `--z-lightbox-bg-o`. |
| `--z-lightbox-bg-o` | `95%` | `.z-lightbox` | `background-color` | Overlay opacity percentage used in the background mix. |
| `--z-lightbox-blur` | `var(--z-global-blur)` | `.z-lightbox` | `-webkit-backdrop-filter`, `backdrop-filter` | Overlay backdrop blur radius. |
| `--z-lightbox-caption-bg` | `var(--z-bg)` | `.z-lightbox-caption` | `background-color` | Caption background base color, mixed with transparency using `--z-lightbox-caption-bg-o`. |
| `--z-lightbox-caption-bg-o` | `80%` | `.z-lightbox-caption` | `background-color` | Caption background opacity percentage used in the mix. |
| `--z-lightbox-caption-color` | `var(--z-bg-f)` | `.z-lightbox-caption` | `color` | Caption text base color, mixed with transparency using `--z-lightbox-caption-color-o`. |
| `--z-lightbox-caption-color-o` | `100%` | `.z-lightbox-caption` | `color` | Caption text opacity percentage used in the mix. |
| `--z-lightbox-caption-padding` | `0.625rem 1rem` | `.z-lightbox-caption` | `padding` | Caption padding. |
| `--z-lightbox-iframe-height` | `80%` | `.z-lightbox-iframe` | `height` | Height of iframe/embed items. |
| `--z-lightbox-iframe-width` | `80%` | `.z-lightbox-iframe` | `width` | Width of iframe/embed items. |
| `--z-lightbox-thumb-max-height` | `100px` | `.z-lightbox-thumbnav:not(.z-lightbox-thumbnav-vertical) :where(img, video)` | `max-height` | Maximum thumbnail height in thumbnav. |
| `--z-lightbox-thumb-max-width` | `100px` | `.z-lightbox-thumbnav-vertical :where(img, video)` | `max-width` | Maximum thumbnail width in thumbnav. |
| `--z-lightbox-transition` | `opacity 150ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-lightbox` | `transition` | Transition timing of the viewer chrome. |
| `--z-lightbox-z-index` | `1010` | `.z-lightbox` | `z-index` | Stacking order of the viewer. |
| `--z-lightbox-zoom-scale` | `1` | `.z-lightbox-items > .z-lightbox-zoomed > img` | `transform` | Scale applied to a zoomed image. |
