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

## Reference inventories

- [CSS Variables (25)](https://next.0build.dev/docs/components/tab/css-vars.md)
- [CSS Classes (5)](https://next.0build.dev/docs/components/tab/css-classes.md)

## Notes

- This component is styling only: switching behavior, keyboard navigation, and the sliding indicator come from the Switcher controller (`z-switcher`).
- The `--z-tab-indicator-x/y/w/h` variables and the `data-indicator-ready` / `data-indicator-animate` attributes are written by the switcher at runtime; theme them rather than setting them by hand.
- Without the switcher, mark the active item `.z-active` yourself; the static underline or pill still renders.

## Guides

- [Introduction](https://next.0build.dev/docs/guides/introduction.md)
- [Theming](https://next.0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
- [Gradients](https://next.0build.dev/docs/guides/gradients.md)

## Related

- [Switcher](https://next.0build.dev/docs/components/switcher.md)
