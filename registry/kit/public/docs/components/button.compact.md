# Button (`.z-button`)

> Styled button classes with color schemes, outline/ghost/text variants, four sizes, and icon-only and grouped layouts.

- **Kind:** css
- **Category:** general

## Examples

### Usage

To apply this component, add the `.z-button` class and a modifier such as `.z-button-default` to an `<a>` or `<button>` element. Add the `disabled` attribute to a `<button>` element to disable the button.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <a class="z-button z-button-default" href="#">Link</a>
  <button class="z-button z-button-default">Button</button>
  <button class="z-button z-button-default" disabled>Disabled</button>
</div>
```

### Style modifiers

There are several style modifiers available. Just add one of the following classes to apply a different look.

```html
<div class="display-flex flex-wrap items-center gap" style="--gap: 2">
  <button class="z-button z-button-default">Default</button>
  <button class="z-button z-button-ghost">Ghost</button>
  <button class="z-button z-button-primary">Primary</button>
  <button class="z-button z-button-secondary">Secondary</button>
  <button class="z-button z-button-success">Success</button>
  <button class="z-button z-button-warning">Warning</button>
  <button class="z-button z-button-info">Info</button>
  <button class="z-button z-button-danger">Danger</button>
  <button class="z-button z-button-text">Text</button>
</div>
```

### Customization

You can use CSS variables to customize this component in any way you prefer.

```html
<div class="gap display-flex flex-wrap items-center" style="--gap: 2">
  <button
    class="z-button"
    style="
      --z-button-bg: var(--color-purple-500);
      --z-button-color: white;
      --z-button-border: var(--color-purple-500);
      --z-button-hover-bg: var(--color-purple-600);
      --z-button-hover-bg-o: 100%;
      --z-button-hover-color: white;
    "
  >
    Custom Purple
  </button>
  <button
    class="z-button"
    style="
      --z-button-bg: var(--color-teal-500);
      --z-button-color: white;
      --z-button-border: var(--color-teal-500);
      --z-button-hover-bg: var(--color-teal-600);
      --z-button-hover-bg-o: 100%;
      --z-button-hover-color: white;
    "
  >
    Custom Teal
  </button>
  <button
    class="z-button"
    style="
      --z-button-bg: var(--color-pink-500);
      --z-button-color: white;
      --z-button-border: var(--color-pink-500);
      --z-button-hover-bg: var(--color-pink-600);
      --z-button-hover-bg-o: 100%;
      --z-button-hover-color: white;
    "
  >
    Custom Pink
  </button>
</div>
```

### Size modifiers

There are several size modifiers available. Just add one of the following classes to make the button smaller or larger.

```html
<div class="display-flex flex-wrap gap" style="--gap: 2">
  <button class="z-button z-button-default z-button-xsmall">xs</button>
  <button class="z-button z-button-primary z-button-xsmall">xs</button>
  <button class="z-button z-button-secondary z-button-xsmall">xs</button>
</div>

<div class="mt display-flex flex-wrap gap" style="--mt: 4; --gap: 2">
  <button class="z-button z-button-default z-button-small">sm</button>
  <button class="z-button z-button-primary z-button-small">sm</button>
  <button class="z-button z-button-secondary z-button-small">sm</button>
</div>

<div class="mt display-flex flex-wrap gap" style="--mt: 4; --gap: 2">
  <button class="z-button z-button-default">md</button>
  <button class="z-button z-button-primary">md</button>
  <button class="z-button z-button-secondary">md</button>
</div>

<div class="mt display-flex flex-wrap gap" style="--mt: 4; --gap: 2">
  <button class="z-button z-button-default z-button-large">lg</button>
  <button class="z-button z-button-primary z-button-large">lg</button>
  <button class="z-button z-button-secondary z-button-large">lg</button>
</div>
```

### Width modifiers

You can use utility classes alongside button classes and the it will follow its width.

```html
<div class="display-flex flex-col gap" style="--gap: 2">
  <button class="z-button z-button-default w" style="--w: 40">w-40</button>
  <button class="z-button z-button-primary w" style="--w: 44">w-44</button>
  <button class="z-button z-button-secondary w" style="--w: 48">w-48</button>
  <button class="z-button z-button-danger w" style="--w: 52">w-52</button>
  <button class="z-button z-button-destructive w-full">w-full</button>
</div>
```

### Icon

Use `.z-button-icon` class to create an icon button, which can be used for social icons or toolbars.

```html
<div class="display-flex gap-x" style="--gap-x: 2">
  <button class="z-button z-button-default z-button-icon">
    <z-icon icon="copy"></z-icon>
  </button>
  <button class="z-button z-button-default z-button-icon">
    <z-icon icon="file"></z-icon>
  </button>
  <button class="z-button z-button-default z-button-icon">
    <z-icon icon="trash"></z-icon>
  </button>
</div>
```

### Group

To create a button group, add the `.z-button-group` class to a `<div>` element around the buttons. That's it!

```html
<div>
  <div class="z-button-group">
    <button class="z-button z-button-secondary">Button</button>
    <button class="z-button z-button-secondary">Button</button>
    <button class="z-button z-button-secondary">Button</button>
  </div>
</div>

<div class="mt" style="--mt: 4">
  <div class="z-button-group">
    <button class="z-button z-button-primary">Button</button>
    <button class="z-button z-button-primary">Button</button>
    <button class="z-button z-button-primary">Button</button>
  </div>
</div>

<div class="mt" style="--mt: 4">
  <div class="z-button-group">
    <button class="z-button z-button-destructive">Button</button>
    <button class="z-button z-button-destructive">Button</button>
    <button class="z-button z-button-destructive">Button</button>
  </div>
</div>
```

### Button with dropdowns

Place a `<z-drop dropdown>` after a button to trigger a dropdown menu.

```html
<div class="z-inline">
  <button class="z-button z-button-default" type="button">Dropdown</button>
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
</div>
```

### Loading

Combine `.z-button` with a spinning icon or inline SVG using `.animate-spin` to indicate a loading state.

```html
<div class="gap display-flex flex-wrap items-center" style="--gap: 2">
  <button class="z-button z-button-primary gap-x" style="--gap-x: 2" type="button">
    <z-icon class="size animate-spin" style="--size: 4" icon="loader"></z-icon>
    <span>Loading</span>
  </button>
  <button class="z-button gap-x" style="--gap-x: 2" type="button" disabled>
    <z-icon class="size animate-spin" style="--size: 4" icon="loader"></z-icon>
    <span>Processing</span>
  </button>
  <button class="z-button z-button-info gap-x" style="--gap-x: 2" type="button">
    <svg
      class="size animate-spin"
      style="--size: 4"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
    <span>Logging in</span>
  </button>
</div>
```

## Reference inventories

- [CSS Variables (19)](https://next.0build.dev/docs/components/button/css-vars.md)
- [CSS Classes (17)](https://next.0build.dev/docs/components/button/css-classes.md)

## Notes

- Buttons are plain elements styled by class; there is no custom element or JavaScript API.
- Size classes adjust the interactive height and padding multipliers; xsmall and small also switch to the small global font size.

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
