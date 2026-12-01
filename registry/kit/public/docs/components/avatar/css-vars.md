# Avatar — CSS Variables

> Part of the [Avatar](https://next.0build.dev/docs/components/avatar.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-avatar-bg` | `var(--z-bg)` | `.z-avatar` | `background-color` | Background behind the image or initials. |
| `--z-avatar-border` | `var(--z-border)` | `.z-avatar` | `border-color` | Border color of the bordered variant. |
| `--z-avatar-border-o` | `4%` | `.z-avatar` | `border-color` | Opacity applied to the bordered variant's border color. |
| `--z-avatar-dot-bg` | `var(--z-danger)` | `.z-avatar-dot-danger::after` | `background-color` | Background color of the status dot; the color variants set it per scheme. |
| `--z-avatar-dot-border` | `var(--z-bg)` | `.z-avatar-dot::after, .z-avatar-dot-top::after, .z-avatar-dot-top-right::after, .z-avatar-dot-right::after, .z-avatar-dot-bottom::after, .z-avatar-dot-bottom-right::after, .z-avatar-dot-bottom-left::after, .z-avatar-dot-left::after, .z-avatar-dot-top-left::after` | `border-color` | Ring color around the status dot. |
| `--z-avatar-dot-size` | `0.875rem` | `.z-avatar-dot::after, .z-avatar-dot-top::after, .z-avatar-dot-top-right::after, .z-avatar-dot-right::after, .z-avatar-dot-bottom::after, .z-avatar-dot-bottom-right::after, .z-avatar-dot-bottom-left::after, .z-avatar-dot-left::after, .z-avatar-dot-top-left::after` | `height`, `width` | Width and height of the status dot. |
| `--z-avatar-radius` | `var(--z-global-radius)` | `.z-avatar` | `border-radius` | Corner radius of the avatar container. |
| `--z-avatar-size` | `2.5rem` | `.z-avatar` | `height`, `width` | Width and height of the avatar. |
