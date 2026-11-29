# Dot Nav — CSS Variables

> Part of the [Dot Nav](https://0build.dev/docs/components/dotnav.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-dotnav-bg` | `var(--z-bg)` | `.z-dotnav` | `background-color` | Container background base color, mixed with transparency using `--z-dotnav-bg-o`. |
| `--z-dotnav-bg-o` | `80%` | `.z-dotnav` | `background-color` | Container background opacity percentage used in the mix. |
| `--z-dotnav-blur` | `var(--z-global-blur)` | `.z-dotnav` | `-webkit-backdrop-filter`, `backdrop-filter` | Backdrop blur radius of the dot container. |
| `--z-dotnav-border-color` | `var(--z-border)` | `.z-dotnav` | `border` | Container border base color, mixed with transparency using `--z-dotnav-border-color-o`. |
| `--z-dotnav-border-color-o` | `var(--z-border-o)` | `.z-dotnav` | `border` | Container border opacity percentage used in the mix. |
| `--z-dotnav-border-width` | `1px` | `.z-dotnav` | `border` | Border width of the dot container. |
| `--z-dotnav-dot-active-color` | `var(--z-primary)` | `.z-dotnav` | `background-color` | Active dot base color, mixed with transparency using `--z-dotnav-dot-active-o`. |
| `--z-dotnav-dot-active-length` | `1.5rem` | `.z-dotnav` | `height`, `width` | Length of the active dot (elongated pill). |
| `--z-dotnav-dot-active-o` | `100%` | `.z-dotnav` | `background-color` | Active dot opacity percentage used in the color mix. |
| `--z-dotnav-dot-color` | `var(--z-bg-f)` | `.z-dotnav` | `background-color` | Dot base color, mixed with transparency using `--z-dotnav-dot-o`. |
| `--z-dotnav-dot-hover-o` | `45%` | `.z-dotnav` | `background-color` | Dot opacity percentage while hovered. |
| `--z-dotnav-dot-o` | `25%` | `.z-dotnav` | `background-color` | Dot opacity percentage used in the color mix. |
| `--z-dotnav-dot-radius` | `9999px` | `.z-dotnav` | `border-radius` | Corner radius of dots. |
| `--z-dotnav-dot-size` | `0.5rem` | `.z-dotnav` | `height`, `width` | Diameter of inactive dots. |
| `--z-dotnav-gap` | `0.375rem` | `.z-dotnav` | `gap` | Gap between dots. |
| `--z-dotnav-padding` | `0.375rem 0.5rem` | `.z-dotnav` | `padding` | Padding of the dot container. |
| `--z-dotnav-radius` | `9999px` | `.z-dotnav` | `border-radius` | Corner radius of the dot container. |
| `--z-dotnav-shadow` | `var(--z-global-shadow-small)` | `.z-dotnav` | `box-shadow` | Box shadow of the dot container. |
| `--z-dotnav-transition` | `200ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-dotnav` | `transition` | Transition timing of the dots. |
