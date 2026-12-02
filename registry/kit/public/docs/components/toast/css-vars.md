# Toast — CSS Variables

> Part of the [Toast](https://next.0build.dev/docs/components/toast.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-toast-base-y` | `0px` | `.z-toast` | `transform` | Computed vertical rest position of the toast (peek or expanded offset). |
| `--z-toast-bg` | `var(--z-drop)` | `.z-toast` | `background-color` | Background color of a toast; re-tinted by rich colors. |
| `--z-toast-blur` | `var(--z-global-blur)` | `.z-toast` | `-webkit-backdrop-filter`, `backdrop-filter` | Backdrop blur radius used by the blur classes. |
| `--z-toast-border-color` | `var(--z-border)` | `.z-toast` | `border` | Border base color, mixed with transparency using `--z-toast-border-o`. |
| `--z-toast-border-o` | `var(--z-border-o)` | `.z-toast` | `border` | Border opacity percentage used in the border color mix. |
| `--z-toast-color` | `var(--z-drop-f)` | `.z-toast` | `color` | Text color of a toast; re-tinted by rich colors. |
| `--z-toast-description-color` | `var(--z-muted-f)` | `.z-toast` | `color` | Text color of the description line. |
| `--z-toast-dir` | `-1` | `.z-toast` | `transform` | Stacking direction: `-1` for bottom groups, `1` for top groups. |
| `--z-toast-front-height` | `auto` | `.z-toast[data-mounted='true'][data-expanded='false'][data-front='false']` | `height` | Set by the singleton: measured height of the front toast, used to clip stacked toasts behind it. |
| `--z-toast-index` | `0` | `.z-toast` | `transform`, `z-index` | Set by the singleton: depth of the toast in the stack (0 = front); drives stacking order, peek offset, and scale. |
| `--z-toast-initial-height` | `auto` | `.z-toast[data-mounted='true'][data-expanded='true'][data-front='false']` | `height` | Set by the singleton: measured natural height of the toast, restored when the stack expands. |
| `--z-toast-offset` | `0px` | `.z-toast` | `transform` | Set by the singleton: expanded-stack offset of the toast from the group edge. |
| `--z-toast-padding` | `0.875rem 1rem` | `.z-toast` | `padding` | Inner padding of a toast. |
| `--z-toast-radius` | `var(--z-global-radius)` | `.z-toast` | `border-radius` | Corner radius of a toast. |
| `--z-toast-scale` | `1` | `.z-toast` | `transform` | Computed scale of the toast; collapsed stacks shrink by 5% per depth. |
| `--z-toast-shadow` | `var(--z-global-shadow)` | `.z-toast` | `box-shadow` | Box shadow of a toast. |
| `--z-toast-swipe-out-x` | `0px` | `.z-toast` | `transform` | Set by the singleton: horizontal exit target of a swipe dismissal. |
| `--z-toast-swipe-out-y` | `0px` | `.z-toast` | `transform` | Set by the singleton: vertical exit target of a swipe dismissal. |
| `--z-toast-swipe-x` | `0px` | `.z-toast` | `transform` | Set by the singleton: live horizontal swipe offset. |
| `--z-toast-swipe-y` | `0px` | `.z-toast` | `transform` | Set by the singleton: live vertical swipe offset. |
| `--z-toaster-gap` | `0.75rem` | `.z-toaster` | `height` | Gap between toasts when the stack is expanded. |
| `--z-toaster-offset-x` | `1.5rem` | `.z-toaster` | `inset-inline-end`, `inset-inline-start`, `max-width` | Horizontal distance from the viewport edge. |
| `--z-toaster-offset-y` | `1.5rem` | `.z-toaster` | `bottom`, `top` | Vertical distance from the viewport edge. |
| `--z-toaster-peek` | `0.875rem` | `.z-toaster` | `transform` | Visible sliver of each stacked toast when the group is collapsed. |
| `--z-toaster-width` | `22.25rem` | `.z-toaster` | `width` | Width of the toaster group on wide viewports. |
| `--z-toaster-z-index` | `1040` | `.z-toaster` | `z-index` | Stacking order of the toaster group. |
