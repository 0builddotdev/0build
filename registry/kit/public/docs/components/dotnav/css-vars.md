# Dot Nav — CSS Variables

> Part of the [Dot Nav](https://next.0build.dev/docs/components/dotnav.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-dotnav-dot-active-color` | `var(--z-primary)` | `.z-dotnav` | `background-color` | Active dot base color, mixed with transparency using `--z-dotnav-dot-active-o`. |
| `--z-dotnav-dot-active-length` | `1.5rem` | `.z-dotnav` | `height`, `width` | Length of the active dot (elongated pill). |
| `--z-dotnav-dot-active-o` | `100%` | `.z-dotnav` | `background-color` | Active dot opacity percentage used in the color mix. |
| `--z-dotnav-dot-color` | `var(--z-bg-f)` | `.z-dotnav` | `background-color` | Dot base color, mixed with transparency using `--z-dotnav-dot-o`. |
| `--z-dotnav-dot-hover-o` | `45%` | `.z-dotnav` | `background-color` | Dot opacity percentage while hovered. |
| `--z-dotnav-dot-o` | `25%` | `.z-dotnav` | `background-color` | Dot opacity percentage used in the color mix. |
| `--z-dotnav-dot-radius` | `9999px` | `.z-dotnav` | `border-radius` | Corner radius of dots. |
| `--z-dotnav-dot-size` | `0.5rem` | `.z-dotnav` | `height`, `width` | Diameter of inactive dots. |
| `--z-dotnav-gap` | `0.375rem` | `.z-dotnav` | `gap` | Gap between dots. |
| `--z-dotnav-transition` | `200ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-dotnav` | `transition` | Transition timing of the dots. |
