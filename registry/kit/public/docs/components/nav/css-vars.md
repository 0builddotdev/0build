# Nav — CSS Variables

> Part of the [Nav](https://0build.dev/docs/components/nav.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-dropdown-nav-divider-border-color` | `var(--z-border)` | `.z-dropdown-nav` | `border-color` | Dropdown divider base color, mixed with transparency using `--z-dropdown-nav-divider-border-color-o`. |
| `--z-dropdown-nav-divider-border-color-o` | `var(--z-border-o)` | `.z-dropdown-nav` | `border-color` | Dropdown divider opacity percentage used in the mix. |
| `--z-dropdown-nav-divider-border-width` | `1px` | `.z-dropdown-nav` | — | Border width of dropdown dividers. |
| `--z-dropdown-nav-divider-margin` | `0` | `.z-dropdown-nav` | — | Margin of dropdown dividers. |
| `--z-dropdown-nav-header-margin` | `0.25rem` | `.z-dropdown-nav` | `margin` | Margin of dropdown section headers. |
| `--z-dropdown-nav-header-padding` | `0.375rem 0.25rem` | `.z-dropdown-nav` | `padding` | Padding of dropdown section headers. |
| `--z-dropdown-nav-header-weight` | `600` | `.z-dropdown-nav` | `font-weight` | Font weight of dropdown section headers. |
| `--z-dropdown-nav-item-hover-bg` | `var(--z-accent)` | `.z-dropdown-nav` | `background-color` | Dropdown hover background base color, mixed with transparency using `--z-dropdown-nav-item-hover-bg-o`. |
| `--z-dropdown-nav-item-hover-bg-o` | `var(--z-accent-o)` | `.z-dropdown-nav` | `background-color` | Dropdown hover background opacity percentage used in the mix. |
| `--z-dropdown-nav-item-hover-color` | `var(--z-accent-f)` | `.z-dropdown-nav` | `color` | Dropdown hover text base color, mixed with transparency using `--z-dropdown-nav-item-hover-color-o`. |
| `--z-dropdown-nav-item-hover-color-o` | `100%` | `.z-dropdown-nav` | `color` | Dropdown hover text opacity percentage used in the mix. |
| `--z-dropdown-nav-item-margin` | `0.25rem` | `.z-dropdown-nav` | `margin` | Margin between dropdown nav items. |
| `--z-dropdown-nav-item-padding` | `0.375rem 0.25rem` | `.z-dropdown-nav` | `padding` | Padding of dropdown nav item links. |
| `--z-nav-divider-color` | `var(--z-border)` | `.z-nav-divider` | `border-color` | Divider base color, mixed with transparency using `--z-nav-divider-color-o`. |
| `--z-nav-divider-color-o` | `var(--z-border-o)` | `.z-nav-divider` | `border-color` | Divider opacity percentage used in the mix. |
| `--z-nav-header-color` | `currentColor` | `.z-nav` | `color` | Text color of `.z-nav-header` (default `currentColor`). |
| `--z-nav-header-font-size` | `1em` | `.z-nav` | `font-size` | Font size of `.z-nav-header` (default `1em`). |
| `--z-nav-header-font-weight` | `600` | `.z-nav` | `font-weight` | Font weight of `.z-nav-header`. |
| `--z-nav-header-margin` | `var(--z-nav-item-margin)` | `.z-nav` | `margin` | Margin of section headers. |
| `--z-nav-header-padding` | `var(--z-nav-item-padding)` | `.z-nav` | `padding` | Padding of section headers. |
| `--z-nav-item-active-bg` | `var(--z-primary)` | `.z-nav-alt` | `background-color` | Active background base color, mixed with transparency using `--z-nav-item-active-bg-o`. |
| `--z-nav-item-active-bg-o` | `100%` | `.z-nav-alt` | `background-color` | Active background opacity percentage used in the mix. |
| `--z-nav-item-active-color` | `var(--z-primary-f)` | `.z-nav-alt` | `color` | Active text base color, mixed with transparency using `--z-nav-item-active-color-o`. |
| `--z-nav-item-active-color-o` | `100%` | `.z-nav-alt` | `color` | Active text opacity percentage used in the mix. |
| `--z-nav-item-active-font-weight` | `400` | `.z-nav-alt` | `font-weight` | Font weight of the active item. |
| `--z-nav-item-bg` | `var(--z-nav-item-active-bg)` | `.z-nav-alt > li.z-active` | `background-color` | Item background base color, mixed with transparency using `--z-nav-item-bg-o`. |
| `--z-nav-item-bg-o` | `var(--z-nav-item-active-bg-o)` | `.z-nav-alt > li.z-active` | `background-color` | Item background opacity percentage used in the mix. |
| `--z-nav-item-color` | `var(--z-muted-f)` | `.z-nav` | `color` | Item text base color, mixed with transparency using `--z-nav-item-color-o`. |
| `--z-nav-item-color-o` | `100%` | `.z-nav` | `color` | Item text opacity percentage used in the mix. |
| `--z-nav-item-font-weight` | `500` | `.z-nav-default > li.z-active` | — | Font weight of nav item links. |
| `--z-nav-item-gap` | `0.5rem` | `.z-nav` | `gap` | Gap between an item's icon and label. |
| `--z-nav-item-hover-bg` | `var(--z-accent)` | `.z-nav-alt` | `background-color` | Hover background base color, mixed with transparency using `--z-nav-item-hover-bg-o`. |
| `--z-nav-item-hover-bg-o` | `4%` | `.z-nav-alt` | `background-color` | Hover background opacity percentage used in the mix. |
| `--z-nav-item-hover-color` | `var(--z-bg-f)` | `.z-nav` | `color` | Hover text base color, mixed with transparency using `--z-nav-item-hover-color-o`. |
| `--z-nav-item-hover-color-o` | `100%` | `.z-nav` | `color` | Hover text opacity percentage used in the mix. |
| `--z-nav-item-margin` | `0` | `.z-nav` | `margin` | Margin between nav items. |
| `--z-nav-item-padding` | `0.25rem 0.5rem` | `.z-nav` | `padding` | Padding of nav item links. |
| `--z-nav-radius` | `var(--z-global-radius)` | `.z-nav` | `border-radius` | Corner radius of nav items. |
| `--z-nav-sub-active-bg` | `var(--z-primary)` | `.z-nav-sub` | `background-color` | Active sub-nav background base color, mixed with transparency using `--z-nav-sub-active-bg-o`. |
| `--z-nav-sub-active-bg-o` | `100%` | `.z-nav-sub` | `background-color` | Active sub-nav background opacity percentage used in the mix. |
| `--z-nav-sub-border` | `var(--z-border)` | `.z-nav-sub, .z-nav-sub ul` | `border-color`, `border-inline-start-color` | Sub-nav border base color, mixed with transparency using `--z-nav-sub-border-o`. |
| `--z-nav-sub-border-o` | `var(--z-border-o)` | `.z-nav-sub, .z-nav-sub ul` | `border-color`, `border-inline-start-color` | Sub-nav border opacity percentage used in the mix. |
| `--z-nav-sub-border-w` | `1px` | `.z-nav` | `border-inline-start-width`, `inset-inline-start`, `width` | Sub-nav inline-start border width. |
| `--z-nav-sub-item-margin` | `0` | `.z-nav` | `margin` | Margin between sub-nav items. |
| `--z-nav-sub-item-padding` | `0.25rem 0.5rem` | `.z-nav` | `padding` | Padding of sub-nav item links. |
| `--z-subnav-item-active-background` | `var(--z-primary)` | `.z-subnav-primary` | `background-color` | Active subnav background base color, mixed with transparency using `--z-subnav-item-active-background-o`. |
| `--z-subnav-item-active-background-o` | `100%` | `.z-subnav-primary` | `background-color` | Active subnav background opacity percentage used in the mix. |
| `--z-subnav-item-active-color` | `var(--z-primary-f)` | `.z-subnav-primary` | `color` | Active subnav text base color, mixed with transparency using `--z-subnav-item-active-color-o`. |
| `--z-subnav-item-active-color-o` | `100%` | `.z-subnav-primary` | `color` | Active subnav text opacity percentage used in the mix. |
| `--z-subnav-item-active-hover-background` | `var(--z-primary)` | `.z-subnav-primary` | `background-color` | Active-hover subnav background base color, mixed with transparency using `--z-subnav-item-active-hover-background-o`. |
| `--z-subnav-item-active-hover-background-o` | `80%` | `.z-subnav-primary` | `background-color` | Active-hover subnav background opacity percentage used in the mix. |
| `--z-subnav-item-active-hover-color` | `var(--z-primary-f)` | `.z-subnav-primary` | `color` | Active-hover subnav text base color, mixed with transparency using `--z-subnav-item-active-hover-color-o`. |
| `--z-subnav-item-active-hover-color-o` | `100%` | `.z-subnav-primary` | `color` | Active-hover subnav text opacity percentage used in the mix. |
| `--z-subnav-item-color` | `var(--z-muted-f)` | `.z-subnav > * > :first-child` | `color` | Subnav text base color, mixed with transparency using `--z-subnav-item-color-o`. |
| `--z-subnav-item-color-o` | `100%` | `.z-subnav > * > :first-child` | `color` | Subnav text opacity percentage used in the mix. |
| `--z-subnav-item-height` | `auto` | `.z-subnav > * > :first-child` | `height` | Height of subnav items. |
| `--z-subnav-item-hover-color` | `var(--z-primary)` | `.z-subnav > * > :first-child` | `color` | Subnav hover text base color, mixed with transparency using `--z-subnav-item-hover-color-o`. |
| `--z-subnav-item-hover-color-o` | `100%` | `.z-subnav > * > :first-child` | `color` | Subnav hover text opacity percentage used in the mix. |
| `--z-subnav-item-padding` | `0 1rem` | `.z-subnav > * > :first-child` | `padding` | Padding of subnav items. |
