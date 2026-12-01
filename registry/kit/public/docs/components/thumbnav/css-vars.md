# Thumb Nav — CSS Variables

> Part of the [Thumb Nav](https://next.0build.dev/docs/components/thumbnav.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-thumbnav-item-padding-horizontal` | `1rem` | `.z-thumbnav` | `margin-inline-start`, `padding-inline-start` | Horizontal spacing between thumbnails (padding and margin). |
| `--z-thumbnav-item-padding-vertical` | `1rem` | `.z-thumbnav-vertical` | `margin-block-start`, `padding-block-start` | Vertical spacing between thumbnails (padding and margin). |
| `--z-thumbnav-overlay-active-opacity` | `0` | `.z-thumbnav` | `opacity` | Overlay opacity on the active thumbnail. |
| `--z-thumbnav-overlay-bg` | `linear-gradient( 180deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.4) )` | `.z-thumbnav > * > *::after` | `background-image` | Overlay background image (gradient) shown over thumbnails. |
| `--z-thumbnav-overlay-hover-opacity` | `0` | `.z-thumbnav` | `opacity` | Overlay opacity while hovered. |
| `--z-thumbnav-overlay-transition` | `opacity 0.1s ease-in-out` | `.z-thumbnav` | `transition` | Transition timing of the overlay. |
