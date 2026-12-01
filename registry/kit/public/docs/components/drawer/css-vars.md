# Drawer — CSS Variables

> Part of the [Drawer](https://next.0build.dev/docs/components/drawer.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-drawer-bg` | `var(--z-bg)` | `.z-drawer` | `background-color` | Background color of the panel. |
| `--z-drawer-border-color` | `var(--z-border)` | `.z-drawer` | `border-color` | Border base color, mixed with transparency using `--z-drawer-border-color-o`. |
| `--z-drawer-border-color-o` | `var(--z-border-o)` | `.z-drawer` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-drawer-border-width` | `1px` | `.z-drawer` | `border-bottom-width`, `border-inline-width`, `border-left-width`, `border-right-width`, `border-top-width` | Border width on the panel's inner edge. |
| `--z-drawer-color` | `var(--z-bg-f)` | `.z-drawer` | `color` | Text color of the panel. |
| `--z-drawer-handle-bg` | `var(--z-border)` | `.z-drawer` | `background-color` | Handle base color, mixed with transparency using `--z-drawer-handle-bg-o`. |
| `--z-drawer-handle-bg-o` | `calc(var(--z-border-o) * 1.25)` | `.z-drawer` | `background-color` | Handle opacity percentage used in the color mix. |
| `--z-drawer-handle-hover-bg-o` | `calc(var(--z-border-o) * 2.25)` | `.z-drawer` | `background-color` | Handle opacity percentage while hovered. |
| `--z-drawer-handle-length` | `5rem` | `.z-drawer` | `height`, `width` | Length of the handle pill. |
| `--z-drawer-handle-radius` | `9999px` | `.z-drawer` | `border-radius` | Corner radius of the handle pill. |
| `--z-drawer-handle-thickness` | `0.375rem` | `.z-drawer` | `height`, `width` | Thickness of the handle pill. |
| `--z-drawer-max-height` | `85dvh` | `.z-drawer` | `max-height` | Maximum height of top/bottom drawers. |
| `--z-drawer-max-width` | `calc(100vw - 2rem)` | `.z-drawer` | `max-width` | Maximum width of left/right drawers. |
| `--z-drawer-radius` | `calc(var(--z-global-radius) * 2)` | `.z-drawer` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius of the panel's outer corners. |
| `--z-drawer-shadow` | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` | `.z-drawer` | `box-shadow` | Box shadow of the panel. |
| `--z-drawer-side-radius` | `0px` | `.z-drawer` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius applied on the placement side. |
| `--z-drawer-transition` | `transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)` | `.z-drawer` | `transition` | Transition timing of the panel slide. |
| `--z-drawer-width` | `24rem` | `.z-drawer` | `width` | Width of left/right drawers. |
| `--z-offcanvas-bar-border-width` | `1px` | `.z-offcanvas-bar` | `border-left-width`, `border-right-width` | Border width of the offcanvas bar's inner edge. |
| `--z-offcanvas-bar-transition` | `left 0.3s ease-out` | `.z-offcanvas-bar` | `transition` | Transition of the offcanvas bar slide. |
| `--z-offcanvas-bar-width` | `288px` | `.z-offcanvas` | `left`, `right`, `width` | Width of the offcanvas bar. |
| `--z-offcanvas-container-transition` | `left 0.3s ease-out` | `.z-offcanvas-container` | `transition` | Transition of the pushed page container. |
| `--z-offcanvas-overlay-bg` | `#000` | `.z-offcanvas-overlay` | `background-color` | Offcanvas backdrop base color, mixed with transparency using `--z-offcanvas-overlay-bg-o`. |
| `--z-offcanvas-overlay-bg-o` | `80%` | `.z-offcanvas-overlay` | `background-color` | Backdrop opacity percentage used in the background mix. |
| `--z-offcanvas-overlay-blur` | `var(--z-global-blur)` | `.z-offcanvas-overlay` | `-webkit-backdrop-filter`, `backdrop-filter` | Backdrop blur radius of the offcanvas overlay. |
| `--z-offcanvas-overlay-opacity` | `1` | `.z-offcanvas-overlay` | `opacity` | Final opacity of the backdrop when open. |
| `--z-offcanvas-overlay-transition` | `opacity 0.15s linear` | `.z-offcanvas-overlay` | `transition` | Transition of the backdrop opacity. |
| `--z-offcanvas-reveal-transition` | `width 0.3s ease-out` | `.z-offcanvas-reveal` | `transition` | Transition of the reveal wrapper's width. |
| `--z-offcanvas-z-index` | `1000` | `.z-offcanvas` | `z-index` | Stacking order of the offcanvas overlay. |
