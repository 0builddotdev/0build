# Number Input (`<z-input-number>`)

> Numeric field with decrement and increment buttons, step snapping, min/max clamping, hold-to-repeat, and spinbutton keyboard support.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

The `<z-input-number>` component is a numeric field with decrement and increment buttons. Type a value, use the buttons, or use the arrow keys. Holding a button keeps stepping until you let go.

```html
<z-input-number aria-label="Quantity"></z-input-number>
```

### Capturing values

Add a `name` attribute to submit the value with a form. The value is sent through a hidden input, and an empty field submits an empty string.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-input-number name="quantity" form="my-form"></z-input-number>
```

To react to changes, listen for `z-input-number:input`. It fires when the committed value changes; `event.detail.value` holds the value as a string.

```html
<z-input-number id="quantity"></z-input-number>

<script>
  document.getElementById('quantity').addEventListener('z-input-number:input', event => {
    console.log(event.detail.value);
  });
</script>
```

### Prepopulating values

Set the `value` attribute to start with a value. Leave it out to start empty; the field stays empty instead of showing 0.

```html
<z-input-number value="5" aria-label="Guests"></z-input-number>

<div class="mt" style="--mt: 4">
  <z-input-number placeholder="Optional" aria-label="Optional amount"></z-input-number>
</div>
```

### Min and max

The `min` and `max` attributes set the allowed range. A button disables itself when its limit is reached, and Home and End jump to the limits. Typed values outside the range are clamped when the field loses focus or you press Enter.

```html
<z-input-number min="1" max="10" value="1" aria-label="Tickets"></z-input-number>
```

### Step

The `step` attribute sets how much each press changes the value. Decimal steps also set how many decimal places are shown.

```html
<z-input-number step="0.5" value="1.5" aria-label="Hours"></z-input-number>

<div class="mt" style="--mt: 4">
  <z-input-number min="0" max="1" step="0.05" value="0.25" aria-label="Opacity"></z-input-number>
</div>
```

> **Note:** Steps count from `min`, like the native `<input type="number">`. With `min="2"` and `step="5"`, the allowed values are 2, 7, 12, and so on. If `max` is not one of them, the highest value you can reach is the last step below it.

### Mouse wheel

Add the `wheel` attribute to let the mouse wheel change the value. It only works while the field has focus, so scrolling the page never changes the value by accident.

```html
<z-input-number wheel min="0" max="100" value="50" aria-label="Volume"></z-input-number>
```

### Size modifiers

Add a size modifier class to the `cls` attribute, next to `z-input-number`, to make the field smaller or larger.

```html
<z-input-number cls="z-input-number z-form-small" aria-label="Small"></z-input-number>

<div class="mt" style="--mt: 4">
  <z-input-number aria-label="Default"></z-input-number>
</div>

<div class="mt" style="--mt: 4">
  <z-input-number cls="z-input-number z-form-large" aria-label="Large"></z-input-number>
</div>
```

### Width

The field fills the width of its container. Wrap it in a narrower element for a compact stepper.

```html
<div class="[w]" style="--w: 9rem">
  <z-input-number min="1" max="99" value="1" aria-label="Quantity"></z-input-number>
</div>
```

### Disable input

Add the `disabled` attribute to disable the field and both buttons.

```html
<z-input-number disabled value="3" aria-label="Quantity"></z-input-number>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `min` | `number \| undefined` | `undefined` | — | Lowest allowed value; also the anchor of the step grid. Omit for no lower bound. |
| `max` | `number \| undefined` | `undefined` | — | Highest allowed value. When it is off the step grid, the highest reachable value is the last step below it. Omit for no upper bound. |
| `step` | `number` | `1` | — | Step increment (default 1). Its decimal places (or those of `min`, whichever is larger) set the display precision. |
| `wheel` | `boolean` | `false` | — | Lets the mouse wheel step the value while the field is focused. |
| `aria-label` | `string` | `''` | — | Accessible label of the field. |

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

Default `cls` target: `host-inner`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `decrement` | `z-input-number-button z-input-number-decrement` | ✓ | ✓ | The decrement button (default `z-input-number-button z-input-number-decrement`). |
| `host-inner` | `z-input-number` | ✓ | ✓ | The field root (default `z-input-number`); the default `cls`/`stl` target. |
| `increment` | `z-input-number-button z-input-number-increment` | ✓ | ✓ | The increment button (default `z-input-number-button z-input-number-increment`). |
| `input` | `z-input-number-input` | ✓ | ✓ | The text field (default `z-input-number-input`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-input-number-bg` | `var(--z-form-input-bg)` | `.z-input-number` | `background-color` | Background of the field (defaults to `--z-form-input-bg`). |
| `--z-input-number-border-color` | `var(--z-input)` | `.z-input-number` | `border-color` | Border base color, mixed with transparency using `--z-input-number-border-color-o`. |
| `--z-input-number-border-color-o` | `var(--z-input-o)` | `.z-input-number` | `border-color` | Border opacity percentage used in the color mix. |
| `--z-input-number-border-width` | `1px` | `.z-input-number` | `border-width` | Border width of the field. |
| `--z-input-number-button-color` | `var(--z-muted-f)` | `.z-input-number-button` | `color` | Button icon base color, mixed with transparency using `--z-input-number-button-color-o`. |
| `--z-input-number-button-color-o` | `100%` | `.z-input-number-button` | `color` | Button icon opacity percentage used in the color mix. |
| `--z-input-number-button-hover-bg` | `var(--z-muted)` | `.z-input-number-button` | `background-color` | Button hover background base color, mixed with transparency using `--z-input-number-button-hover-bg-o`. |
| `--z-input-number-button-hover-bg-o` | `var(--z-muted-o)` | `.z-input-number-button` | `background-color` | Button hover background opacity percentage (defaults to `--z-muted-o`). |
| `--z-input-number-button-hover-color` | `var(--z-bg-f)` | `.z-input-number-button` | `color` | Button hover icon base color, mixed with transparency using `--z-input-number-button-hover-color-o`. |
| `--z-input-number-button-hover-color-o` | `100%` | `.z-input-number-button` | `color` | Button hover icon opacity percentage used in the color mix. |
| `--z-input-number-focus-ring-color` | `var(--z-focus)` | `.z-input-number` | `outline-color` | Focus outline base color, mixed with transparency using `--z-input-number-focus-ring-color-o`. |
| `--z-input-number-focus-ring-color-o` | `100%` | `.z-input-number` | `outline-color` | Focus outline opacity percentage used in the color mix. |
| `--z-input-number-input-color` | `var(--z-bg-f)` | `.z-input-number-input` | `color` | Text base color, mixed with transparency using `--z-input-number-input-color-o`. |
| `--z-input-number-input-color-o` | `100%` | `.z-input-number-input` | `color` | Text opacity percentage used in the color mix. |
| `--z-input-number-input-text-align` | `center` | `.z-input-number-input` | `text-align` | Text alignment of the value (default `center`). |
| `--z-input-number-radius` | `var(--z-form-input-radius)` | `.z-input-number` | `border-radius` | Corner radius of the field. |
| `--z-input-number-shadow` | `var(--z-form-input-shadow)` | `.z-input-number` | `box-shadow` | Box shadow of the field. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `decrement` | `Decrease` | Accessible label of the decrement button. |
| `increment` | `Increase` | Accessible label of the increment button. |

## Icon Keys

| Key | Used in | Description |
| --- | --- | --- |
| `minus` | `decrement` | Icon on the decrement button. |
| `plus` | `increment` | Icon on the increment button. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-input-number:input` | — | `{ value: string \| string[] }` | Fires when the committed value changes (button, key, wheel, or commit on blur/Enter); `detail.value` is the value as a string, empty when cleared. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-disabled` | — | `descendant` | `marker` | Set on the root to reflect the disabled state. |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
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
| `.z-input-number` | `root` | `z-input-number` | Root class: bordered field holding the buttons and the text field. |
| `.z-input-number-button` | `element` | `.z-input-number` | The decrement and increment buttons. |
| `.z-input-number-input` | `state` | `.z-input-number` | The borderless, centered text field. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowUp` / `ArrowDown` | Steps the value up or down by one step. | — |
| `PageUp` / `PageDown` | Steps the value by ten steps. | — |
| `Home` / `End` | Jumps to `min` or `max` when set. | — |
| `Enter` | Commits the typed text (snap to step, clamp to bounds). | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `decrement` | `aria-label="${this.getI18nText('decrement', this.defaultI18n)}"` | Decrement button labeled by the `decrement` i18n text; disabled at the minimum; out of the tab order. |
| `host-inner` | — | Field root; no ARIA attributes. |
| `increment` | `aria-label="${this.getI18nText('increment', this.defaultI18n)}"` | Increment button labeled by the `increment` i18n text; disabled at the maximum; out of the tab order. |
| `input` | `aria-label="${this['aria-label'] \|\| nothing}"`, `aria-required="${this.required}"`, `aria-valuemax="${this.hasMax ? this.max! : nothing}"`, `aria-valuemin="${this.hasMin ? this.min! : nothing}"`, `aria-valuenow="${n ?? nothing}"`, `role="spinbutton"` | Text field: `role="spinbutton"` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` (omitted when unset), `aria-required`, and the `aria-label` attribute. |

> The field is the only tab stop; the buttons are pointer conveniences and use `tabindex="-1"`.

> Each button disables itself when its bound is reached.

## Notes

- Typed text is committed on blur or Enter: it snaps to the step grid and clamps to `min`/`max`. Text that is not a number reverts to the last valid value; a comma is accepted as the decimal separator.
- The step grid is anchored at `min` (or 0), matching native `<input type="number">`: `min="2" step="5"` allows 2, 7, 12, …
- An empty field stays empty (it does not become 0). The first step from empty lands on `min` (or 0) instead of skipping past it.
- Holding a button repeats the step after a short delay until the pointer is released or a bound is reached.
- The value submits through a hidden form input named by `name`.
- Built-in CSS skeleton reserves layout space automatically before JS upgrades (`skeleton.css`), sized from the `z-form-*` class in `cls`; no manual height wrapper is needed.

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

- [Range Slider](https://0build.dev/docs/components/input-range.md)
- [Form](https://0build.dev/docs/components/form.md)
