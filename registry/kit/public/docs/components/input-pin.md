# PIN Input (`<z-input-pin>`)

> Segmented one-character fields for verification codes, with auto-advance, paste distribution, and completion events.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

Use `<z-input-pin>` for segmented one-character alphanumeric inputs such as verification codes, PINs, or OTPs.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-input-pin></z-input-pin>
</div>
```

### Capturing values

There are several ways to capture values from the `<z-input-pin>` component. The simplest approach is to add a `name` attribute to the component.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-input-pin name="pin" form="my-form"></z-input-pin>
```

### Customize length

By default, the Input PIN component is set to accept 6 characters. However, you can easily customize this by adding the `length` attribute to the `<z-input-pin>` element.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-input-pin length="4"></z-input-pin>
</div>
```

### Separated input

By default, the input fields in the Input PIN component are displayed adjacent to each other. To add visual separation between each input, simply add the `.z-input-pin-separated` class to the `cls` attribute.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-input-pin cls="z-input-pin z-input-pin-separated"></z-input-pin>
</div>
```

### Size modifiers

There are several size modifiers available. Just add one of the following classes to the `cls` attribute to make the input smaller or larger.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2)">
  <z-input-pin cls="z-input-pin z-form-xsmall"></z-input-pin>
</div>

<div
  class="mt [h]"
  style="--mt: 4; --h: calc(var(--z-global-font-size) * 2.25)"
>
  <z-input-pin cls="z-input-pin z-form-small"></z-input-pin>
</div>

<div
  class="mt [h]"
  style="--mt: 4; --h: calc(var(--z-global-font-size) * 2.75)"
>
  <z-input-pin cls="z-input-pin z-form-medium"></z-input-pin>
</div>

<div class="mt [h]" style="--mt: 4; --h: calc(var(--z-global-font-size) * 3)">
  <z-input-pin cls="z-input-pin z-form-large"></z-input-pin>
</div>
```

### Disable input

To prevent user input, add the `disabled` attribute to the `<z-input-pin>` element. This will disable all input fields, making it impossible for users to enter or modify the PIN sequence.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-input-pin disabled></z-input-pin>
</div>
```

### Error state

To indicate an error state in the form, simply add the `.z-form-danger` class to the `cls` attribute. This will apply a "danger" state to the component, providing visual feedback to the user.

```html
<div class="space-y" style="--space-y: 2">
  <label
    class="z-form-label color display-block"
    style="--color: var(--z-danger)"
  >
    OTP
  </label>
  <div
    class="z-form-controls [h]"
    style="--h: calc(var(--z-global-font-size) * 2.5)"
  >
    <z-input-pin cls="z-input-pin z-form-danger"></z-input-pin>
  </div>
  <p class="z-form-help color" style="--color: var(--z-danger)">
    This field is required.
  </p>
</div>
```

### Preventing layout shift

When loading Web Components, there may be a brief delay before the content is fully rendered. This can result in a flash of unstyled content or unprocessed templates.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-input-pin>...</z-input-pin>
</div>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `autofocus` | `boolean` | `false` | — | Focuses the first field on mount. |
| `length` | `number` | `6` | — | Number of digit fields (default 6). |
| `input-mode` | `'numeric' \| 'text'` | `'numeric'` | — | Virtual keyboard mode: `numeric` (default) or `text`. |

### Inherited from `InputMixin`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | `InputMixin` | Disables the control so it cannot be interacted with. |
| `form` | `string` | `''` | `InputMixin` | Associates the hidden form input with a form by id, even when the component sits outside that form. |
| `name` | `string` | `''` | `InputMixin` | Field name for the hidden form input; array values submit as `name[]`. |
| `placeholder` | `string` | `''` | `InputMixin` | Placeholder text for the control's empty state. |
| `required` | `boolean` | `false` | `InputMixin` | Marks the control as required. |
| `value` | `string` | `''` | `InputMixin` | Initial value of the control, synchronized with the hidden form input. |

### Inherited from `Hwc`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `i18n` | `string` | `''` | `Hwc` | Per-instance text overrides as `key: text` pairs, merged over the global `z-i18n` script and the built-in defaults. |
| `floating` | `string` | `''` | `Hwc` | Floating UI placement options (for example `offset` and `shiftPadding`) parsed as `key: value` pairs. |
| `force-prevent-rerender` | `boolean` | `false` | `Hwc` | Skips re-rendering after the first render; an existing `data-host-inner` child is adopted as the rendered DOM. |
| `template` | `string` | `''` | `Hwc` | Selector or id of an external element or `<template>` whose inner content is cloned in place of an inline `template[data-fn="template"]` child. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `wrapper`. Default `stl` target: `wrapper`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `description` | `sr-only` | ✓ | ✓ | Group description (default `sr-only`). |
| `host-inner` | — | ✓ | ✓ | Rendered root wrapper. |
| `input` | — | ✓ | ✓ | One single-character field. |
| `label` | `sr-only` | ✓ | ✓ | Group label (default `sr-only`). |
| `wrapper` | `z-input-pin` | ✓ | ✓ | The fields wrapper (default `z-input-pin`); the default `cls`/`stl` target. |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-input-pin-focus-ring-color` | `var(--z-focus)` | `.z-input-pin` | `outline-color` | Focus ring base color, mixed with transparency using `--z-input-pin-focus-ring-color-o`. |
| `--z-input-pin-focus-ring-color-o` | `100%` | `.z-input-pin` | `outline-color` | Focus ring opacity percentage used in the mix. |
| `--z-input-pin-input-border-color` | `var(--z-input)` | `.z-input-pin input` | `border-color` | Field border base color, mixed with transparency using `--z-input-pin-input-border-color-o`. |
| `--z-input-pin-input-border-color-o` | `var(--z-input-o)` | `.z-input-pin input` | `border-color` | Field border opacity percentage used in the mix. |
| `--z-input-pin-radius` | `var(--z-form-input-radius)` | `.z-input-pin` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius of the fields. |
| `--z-input-pin-separated-gap` | `0.5rem` | `.z-input-pin.z-input-pin-separated` | `gap` | Gap between separated fields. |
| `--z-input-pin-separated-input-shadow` | `var(--z-form-input-shadow)` | `.z-input-pin.z-input-pin-separated` | `box-shadow` | Box shadow of each separated field. |
| `--z-input-pin-shadow` | `var(--z-form-input-shadow)` | `.z-input-pin` | `box-shadow` | Box shadow of the joined field. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `complete` | `PIN entry complete` | Announcement when all fields are filled. |
| `description` | `Enter {length}-digit code` | Group description template with `{length}`. |
| `field-filled` | `Field {n} filled` | Announcement template when a field is filled, with `{n}`. |
| `field-label` | `Digit {n} of {total}` | Per-field label template with `{n}` and `{total}`. |
| `label` | `PIN Code` | Accessible group label. |
| `loaded` | `PIN input ready` | Announcement when the input is ready. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-input-pin:change` | — | `{ value: string \| string[] }` | Fires when the committed code changes; `detail.value` carries the joined code. |
| `z-input-pin:complete` | — | `{ value: string }` | Fires when every field is filled; `detail.value` carries the joined code. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-pin-input` | — | `descendant` | `marker` | Marks each single-character field. |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |

## Child Content

- `<script data-fn="config">` — JSON configuration script parsed by the base class (i18n, cls, stl, floating).

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `config` | Marks the script as configuration (value: `config`). |
  | `data-reactive` | — | `boolean` | Re-parses the configuration when the script mutates. |

- `<select data-fn="data-source">` — Hidden select parsed into grouped option data by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `data-source` | Marks the select as the data source (value: `data-source`). |
  | `data-reactive` | — | `boolean` | Re-parses the options when the select mutates. |

  - `<optgroup>` — Groups options under a label.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `label` | ✓ | `string` | Group header text; also the default group key. |
    | `disabled` | — | `boolean` | Disables every option in the group. |
    | `data-key` | — | `string` | Overrides the group key used in the parsed data. |
    | `data-keywords` | — | `comma-separated string` | Comma-separated keywords stored with the group's data. |

    - `<option>` — One option entry within the group.

      | Attribute | Required | Type | Description |
      | --- | --- | --- | --- |
      | `value` | — | `string` | Value carried by this option in the parsed data. |
      | `disabled` | — | `boolean` | Makes the option non-selectable. |
      | `selected` | — | `boolean` | Marks the option as initially selected. |
      | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated; searched alongside the label and value. |

  - `<option>` — One ungrouped option entry.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `value` | — | `string` | Value carried by this option in the parsed data. |
    | `disabled` | — | `boolean` | Makes the option non-selectable. |
    | `selected` | — | `boolean` | Marks the option as initially selected. |
    | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated. |

- `<template data-fn="icons">` — Instance-level icon repository.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `icons` | Marks the template as an icon source (value: `icons`). |
  | `data-reactive` | — | `boolean` | Re-parses the icons when the template mutates. |

  - `<*>` — One icon element.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `data-key` | ✓ | `string` | Icon key referenced by `$icons`. |

- `<template data-fn="template">` — Deferred content template mounted by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `template` | Marks the template for deferred mounting (value: `template`). |
  | `data-reactive` | — | `boolean` | Re-parses the template when it mutates. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-input-pin` | `root` | `z-input-pin` | Root class of the fields wrapper. |
| `.z-input-pin-separated` | `modifier` | `.z-input-pin` | Separated presentation: individual boxed fields with a gap. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowLeft` / `ArrowRight` | Move between fields. | — |
| `Backspace` | Clears the current field and steps back. | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `description` | — | Visually hidden group description. |
| `host-inner` | `aria-labelledby="${this.groupId}-label ${this.groupId}-desc"`, `role="group"` | Group container: `role="group"` labeled by the label and description. |
| `input` | `aria-label="dynamic"` | Single-character field with a per-digit `aria-label`. |
| `label` | — | Visually hidden group label. |
| `wrapper` | `role="presentation"` | Fields wrapper: `role="presentation"`. |

> The group is labeled and described; each field announces its digit position, and completion is announced politely.

> Pasted codes are distributed across the fields.

## Notes

- Typing auto-advances to the next field; the joined value submits through the hidden form input and fires `change` plus `complete`.
- Add `.z-input-pin-separated` for boxed, spaced fields.

## Guides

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

- [Tag Input](https://next.0build.dev/docs/components/input-tag.md)
- [Time Input](https://next.0build.dev/docs/components/input-time.md)
