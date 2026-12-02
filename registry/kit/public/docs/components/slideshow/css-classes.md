# Slideshow — CSS Classes

> Part of the [Slideshow](https://next.0build.dev/docs/components/slideshow.md) reference.

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-active` | `state` | `.z-slideshow` | State class on the visible slide. |
| `.z-dragging` | `state` | `.z-slideshow` | State class on the deck during a drag. |
| `.z-slideshow` | `root` | `z-slideshow` | Root class, also styled on the `z-slideshow` host. |
| `.z-slideshow-items` | `element` | `.z-slideshow` | The deck container holding the slides; sized by `ratio`/`min-height`/`max-height`. |
| `.z-slideshow-viewport` | `element` | `.z-slideshow` | Overflow-clipping viewport wrapper around `.z-slideshow-items`; auto-created if omitted and sized by `ratio`/`min-height`/`max-height`. |
