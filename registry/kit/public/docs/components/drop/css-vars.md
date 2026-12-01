# Drop — CSS Variables

> Part of the [Drop](https://next.0build.dev/docs/components/drop.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-drop-enter-duration` | `120ms` | `z-drop > .z-drop` | `animation` | Duration of the enter animation. |
| `--z-drop-enter-timing` | `cubic-bezier(0.16, 1, 0.3, 1)` | `z-drop > .z-drop` | `animation` | Easing of the enter animation. |
| `--z-drop-icon-margin` | `0.5rem` | `.z-drop-parent-icon` | `margin-inline-start` | Inline-start margin of the parent chevron icon. |
| `--z-drop-icon-transition` | `0.3s transform` | `.z-drop-parent-icon` | `transition` | Transition of the parent chevron rotation. |
| `--z-drop-slide-x` | `0` | `z-drop > .z-drop` | — | Horizontal enter-slide offset for the current side. |
| `--z-drop-slide-y` | `-4px` | `z-drop > .z-drop` | — | Vertical enter-slide offset for the current side. |
| `--z-drop-width` | `18rem` | `.z-drop` | `width` | Default width of the drop panel. |
| `--z-drop-z-index` | `1020` | `.z-drop` | `z-index` | Stacking order of the drop panel. |
| `--z-dropbar-lg-padding` | `2.5rem 0` | `.z-dropbar-lg` | `padding` | Padding of the large dropbar variant. |
| `--z-dropdown-bg` | `var(--z-drop)` | `.z-dropdown` | `background-color` | Dropdown background base color, mixed with transparency using `--z-dropdown-bg-o`. |
| `--z-dropdown-bg-o` | `100%` | `.z-dropdown` | `background-color` | Dropdown background opacity percentage used in the mix. |
| `--z-dropdown-border-color` | `var(--z-border)` | `.z-dropdown` | `border-color` | Dropdown border base color, mixed with transparency using `--z-dropdown-border-color-o`. |
| `--z-dropdown-border-color-o` | `var(--z-border-o)` | `.z-dropdown` | `border-color` | Dropdown border opacity percentage used in the mix. |
| `--z-dropdown-border-width` | `1px` | `.z-dropdown` | `border-width` | Dropdown border width. |
| `--z-dropdown-color` | `var(--z-drop-f)` | `.z-dropdown` | `color` | Dropdown text base color, mixed with transparency using `--z-dropdown-color-o`. |
| `--z-dropdown-color-o` | `100%` | `.z-dropdown` | `color` | Dropdown text opacity percentage used in the mix. |
| `--z-dropdown-dropbar-bg` | `transparent` | `.z-dropdown-dropbar` | `background-color` | Dropbar-dropdown background base color, mixed with transparency using `--z-dropdown-dropbar-bg-o`. |
| `--z-dropdown-dropbar-bg-o` | `0%` | `.z-dropdown-dropbar` | `background-color` | Dropbar-dropdown background opacity percentage used in the mix. |
| `--z-dropdown-dropbar-shadow` | `none` | `.z-dropdown-dropbar` | `box-shadow` | Dropbar-dropdown box shadow. |
| `--z-dropdown-dropbar-width` | `auto` | `.z-dropdown-dropbar` | `width` | Dropbar-dropdown width. |
| `--z-dropdown-radius` | `var(--z-global-radius)` | `.z-dropdown` | `border-radius` | Dropdown corner radius. |
| `--z-dropdown-shadow` | `var(--z-global-shadow-small)` | `.z-dropdown` | `box-shadow` | Dropdown box shadow. |
| `--z-dropdown-width` | `auto` | `.z-dropdown` | `width` | Dropdown width. |
| `--z-dropnav-z` | `1020` | `.z-dropnav-dropbar` | `z-index` | Stacking order of the dropnav presentation. |
