# Tab (`.z-tab`)

> Underline and pill tablist styles with horizontal, bottom, and left/right layouts, plus a sliding active indicator driven by the Switcher controller.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

Wrap a `.z-tab` list in `<z-switcher no-connect>` to render interactive tabs with keyboard navigation and the sliding indicator.

```html
<z-switcher no-connect>
  <ul class="z-tab">
    <li class="z-active"><a href="#">Left</a></li>
    <li><a href="#">Item</a></li>
    <li><a href="#">Item</a></li>
    <li class="z-disabled"><a href="#" tabindex="-1">Disabled</a></li>
  </ul>
</z-switcher>
```

### Alternative layout

Use the `.z-tab-alt` class for the alternative layout.

```html
<z-switcher no-connect>
  <ul class="z-tab-alt">
    <li class="z-active"><a href="#">Account</a></li>
    <li><a href="#">Password</a></li>
  </ul>
</z-switcher>
```

### Bottom modifier

Add the `.z-tab-bottom` class to flip tab items to the bottom.

```html
<z-switcher no-connect>
  <ul class="z-tab z-tab-bottom">
    <li class="z-active"><a href="#">Left</a></li>
    <li><a href="#">Item</a></li>
    <li><a href="#">Item</a></li>
  </ul>
</z-switcher>
```

### Left/Right modifiers

Add `.z-tab-left` or `.z-tab-right` to align tabs vertically on the left or right, and pass `media="sm"` to `<z-switcher>` to switch back to horizontal on narrower viewports.

### Left and right

`.z-tab-left` and `.z-tab-right` stack the tabs vertically.

```html
<div class="display-grid grid-cols gap" style="--grid-cols: 2; --gap: 4">
  <z-switcher no-connect>
    <ul class="z-tab z-tab-left flex-col">
      <li class="z-active"><a class="py" style="--py: 2" href="#">Left</a></li>
      <li><a class="py" style="--py: 2" href="#">Item</a></li>
      <li><a class="py" style="--py: 2" href="#">Item</a></li>
    </ul>
  </z-switcher>

  <z-switcher no-connect>
    <ul class="z-tab z-tab-right">
      <li class="z-active">
        <a class="px py" style="--px: 4; --py: 2" href="#">Right</a>
      </li>
      <li><a class="px py" style="--px: 4; --py: 2" href="#">Item</a></li>
      <li><a class="px py" style="--px: 4; --py: 2" href="#">Item</a></li>
    </ul>
  </z-switcher>
</div>
```

### Responsive

With `media="sm"`, the tabs stay horizontal on small screens and switch to vertical at the `sm` breakpoint.

```html
<z-switcher no-connect media="sm">
  <ul class="z-tab z-tab-left">
    <li class="z-active"><a href="#">Left</a></li>
    <li><a href="#">Item</a></li>
    <li><a href="#">Item</a></li>
  </ul>
</z-switcher>
```

### Alignment

You can combine tabs with the utility classes to modify the alignment of the navigations.

```html
<div>
  <z-switcher no-connect>
    <ul class="z-tab">
      <li class="z-active"><a href="#">Left</a></li>
      <li><a href="#">Item</a></li>
      <li><a href="#">Item</a></li>
    </ul>
  </z-switcher>
</div>

<div class="mt" style="--mt: 4">
  <z-switcher no-connect>
    <ul class="z-tab justify-center">
      <li class="z-active"><a href="#">Center</a></li>
      <li><a href="#">Item</a></li>
      <li><a href="#">Item</a></li>
    </ul>
  </z-switcher>
</div>

<div class="mt" style="--mt: 4">
  <z-switcher no-connect>
    <ul class="z-tab justify-end">
      <li class="z-active"><a href="#">Right</a></li>
      <li><a href="#">Item</a></li>
      <li><a href="#">Item</a></li>
    </ul>
  </z-switcher>
</div>

<div class="mt" style="--mt: 4">
  <z-switcher no-connect>
    <ul class="z-tab justify-between">
      <li class="z-active"><a href="#">Justify</a></li>
      <li><a href="#">Item</a></li>
      <li><a href="#">Item</a></li>
      <li><a href="#">Item</a></li>
    </ul>
  </z-switcher>
</div>
```

### Tabs and dropdown

Combine `.z-tab` with `<z-drop dropdown>` to trigger a dropdown menu from a tab item.

```html
<z-switcher no-connect>
  <ul class="z-tab">
    <li class="z-active"><a href="#">Active</a></li>
    <li><a href="#">Item</a></li>
    <li data-switcher-ignore>
      <a href="#">
        <span class="mr" style="--mr: 2">More</span>
        <z-icon icon="chevron-down"></z-icon>
      </a>
      <z-drop dropdown>
        <template data-fn="template">
          <ul class="z-nav z-dropdown-nav">
            <li class="z-active"><a href="#">Active</a></li>
            <li><a href="#">Item</a></li>
            <li class="z-nav-header">Header</li>
            <li><a href="#">Item</a></li>
            <li><a href="#">Item</a></li>
            <li class="z-nav-divider"></li>
            <li><a href="#">Item</a></li>
          </ul>
        </template>
      </z-drop>
    </li>
  </ul>
</z-switcher>
```

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-tab-active-border-color` | `var(--z-primary)` | `.z-tab > .z-active > a, .z-tab > .z-active > button` | `border-color` | Border color of the active tab's underline or side bar. |
| `--z-tab-active-border-color-o` | `100%` | `.z-tab > .z-active > a, .z-tab > .z-active > button` | `border-color` | Opacity applied to the active border color. |
| `--z-tab-alt-active-bg` | `var(--z-bg)` | `.z-tab-alt` | `background-color` | Background of the active pill, also used by the sliding indicator. |
| `--z-tab-alt-active-shadow` | `var(--z-global-shadow-small)` | `.z-tab-alt` | `box-shadow` | Shadow of the active pill and the sliding indicator. |
| `--z-tab-alt-padding` | `0.25rem` | `.z-tab-alt` | `padding` | Outer padding of the pill tablist track. |
| `--z-tab-alt-padding-inner` | `0 0.75rem` | `.z-tab-alt` | `padding` | Inner padding of each pill tab link. |
| `--z-tab-alt-radius` | `var(--z-global-radius)` | `.z-tab-alt` | `border-radius` | Corner radius of the pill tablist track. |
| `--z-tab-alt-radius-inner` | `var(--z-global-radius-small)` | `.z-tab-alt` | `border-radius` | Corner radius of the active pill and the sliding indicator. |
| `--z-tab-alt-transition` | `150ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-tab-alt` | `transition` | Transition timing for pill color and indicator movement. |
| `--z-tab-border-color` | `var(--z-border)` | `.z-tab` | `border-bottom`, `border-left` | Color of the tablist baseline (the bottom border, or the side border in left/right layouts). |
| `--z-tab-border-o` | `var(--z-border-o)` | `.z-tab` | `border-bottom`, `border-left` | Opacity applied to the baseline color. |
| `--z-tab-font-size` | `var(--z-global-font-size-small)` | `.z-tab` | `font-size` | Font size of tab links. |
| `--z-tab-indicator-color` | `var(--z-primary)` | `.z-tab` | `background-color` | Color of the sliding active indicator. |
| `--z-tab-indicator-h` | `0px` | `.z-tab[data-indicator-ready]::after` | `height`, `transform` | Height of the active tab, written by the switcher at runtime to size the indicator. |
| `--z-tab-indicator-o` | `100%` | `.z-tab` | `background-color` | Opacity applied to the indicator color. |
| `--z-tab-indicator-w` | `0px` | `.z-tab[data-indicator-ready]::after` | `transform`, `width` | Width of the active tab, written by the switcher at runtime to size the indicator. |
| `--z-tab-indicator-x` | `0px` | `.z-tab[data-indicator-ready]::after` | `transform` | Horizontal offset of the active tab, written by the switcher at runtime to position the indicator. |
| `--z-tab-indicator-y` | `0px` | `.z-tab[data-indicator-ready]::after` | `transform` | Vertical offset of the active tab, written by the switcher at runtime to position the indicator. |
| `--z-tab-item-padding` | `0.3125rem 0.625rem` | `.z-tab` | `padding` | Padding of each tab link. |
| `--z-tab-link-color` | `var(--z-muted-f)` | `.z-tab > * > a, .z-tab > * > button` | `color` | Text color of inactive tab links. |
| `--z-tab-link-color-o` | `100%` | `.z-tab > * > a, .z-tab > * > button` | `color` | Opacity applied to the inactive link color. |
| `--z-tab-link-gap` | `0.25em` | `.z-tab` | `column-gap` | Gap between a tab link's icon and its label. |
| `--z-tab-link-hover-color` | `var(--z-bg-f)` | `.z-tab > * > a, .z-tab > * > button` | `color` | Text color of tab links on hover. |
| `--z-tab-link-hover-color-o` | `100%` | `.z-tab > * > a, .z-tab > * > button` | `color` | Opacity applied to the hover link color. |
| `--z-tab-transition` | `150ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-tab` | `transition` | Transition timing for tab link color and indicator movement. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-tab` | `root` | `.z-tab` | Underline tablist: a flex list of links or buttons sharing a baseline, with an active underline. Mark the active item `.z-active` and disabled items `.z-disabled`. |
| `.z-tab-alt` | `element` | `.z-tab` | Pill-style tablist variant: a rounded track whose active item is a raised pill. Use in place of `.z-tab`. |
| `.z-tab-bottom` | `modifier` | `.z-tab` | Moves the baseline and the active border to the top edge of the tablist. |
| `.z-tab-left` | `modifier` | `.z-tab` | Vertical tablist drawn on the left side, with the baseline and active bar on its right edge. |
| `.z-tab-right` | `modifier` | `.z-tab` | Vertical tablist drawn on the right side, with the baseline and active bar on its left edge. |

## Notes

- This component is styling only: switching behavior, keyboard navigation, and the sliding indicator come from the Switcher controller (`z-switcher`).
- The `--z-tab-indicator-x/y/w/h` variables and the `data-indicator-ready` / `data-indicator-animate` attributes are written by the switcher at runtime; theme them rather than setting them by hand.
- Without the switcher, mark the active item `.z-active` yourself; the static underline or pill still renders.

## Guides

- [Introduction](https://0build.dev/docs/guides/introduction.md)
- [Theming](https://0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
- [Utilities](https://0build.dev/docs/guides/utilities.md)
- [Runtime](https://0build.dev/docs/guides/runtime.md)
- [Gradients](https://0build.dev/docs/guides/gradients.md)
- [Tailwind CSS](https://0build.dev/docs/guides/tailwind.md)

## Related

- [Switcher](https://0build.dev/docs/components/switcher.md)
