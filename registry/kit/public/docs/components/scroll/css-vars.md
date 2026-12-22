# Scroll — CSS Variables

> Part of the [Scroll](https://0build.dev/docs/components/scroll.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-scroll-fade-duration` | `200ms` | `:is(z-scroll, .z-scroll)` | `transition`, `transition-duration` | Duration of the fade and widen transitions. |
| `--z-scroll-offset` | `0.125rem` | `:is(z-scroll, .z-scroll)` | `inset-block`, `inset-block-end`, `inset-inline`, `inset-inline-end` | Gap between the track and the edge of the scroll area. |
| `--z-scroll-radius` | `9999px` | `:is(z-scroll, .z-scroll)` | `border-radius` | Corner radius of tracks and thumbs. |
| `--z-scroll-size` | `0.375rem` | `:is(z-scroll, .z-scroll)` | `height`, `width` | Track thickness at rest. |
| `--z-scroll-size-hover` | `0.625rem` | `:is(z-scroll, .z-scroll)` | `height`, `inset-block-end`, `inset-inline-end`, `width` | Track thickness while hovered or dragged. |
| `--z-scroll-thumb-bg` | `var(--z-bg-f)` | `:is(z-scroll, .z-scroll)` | `background-color` | Thumb base color, mixed with transparency using `--z-scroll-thumb-bg-o`. |
| `--z-scroll-thumb-bg-o` | `30%` | `:is(z-scroll, .z-scroll)` | `background-color` | Thumb opacity percentage at rest. |
| `--z-scroll-thumb-hover-bg-o` | `50%` | `:is(z-scroll, .z-scroll)` | `background-color` | Thumb opacity percentage while its track is hovered or dragged. |
| `--z-scroll-thumb-min-size` | `2rem` | `:is(z-scroll, .z-scroll)` | `min-height`, `min-width` | Smallest thumb length, so very long content keeps a grabbable thumb. |
| `--z-scroll-track-bg` | `var(--z-muted)` | `:is(z-scroll, .z-scroll)` | `background-color` | Track background base color (shown on hover or drag), mixed with transparency using `--z-scroll-track-bg-o`. |
| `--z-scroll-track-bg-o` | `var(--z-muted-o)` | `:is(z-scroll, .z-scroll)` | `background-color` | Track background opacity percentage. |
