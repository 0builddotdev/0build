# Date Range Input (`<z-input-date-range>`)

> Dropdown field for picking a start and end date with a calendar range; shows the formatted range and submits both dates.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `BaseCalendarMixin`, `DropdownMixin`, `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

The `<z-input-date-range>` component is a field that opens a range calendar. Pick a start and an end; the dropdown closes and the field shows the range.

```html
<z-input-date-range cls="z-input-fake justify-between"></z-input-date-range>
```

### Capturing values

Add a `name` attribute to submit the range with a form. It is sent as `name[]` twice: the start, then the end.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-input-date-range
  cls="z-input-fake justify-between"
  name="trip"
  form="my-form"
></z-input-date-range>
```

To react to changes, listen for `z-input-date-range:change`. It fires when a complete range is picked or the range is cleared; `event.detail` has `value`, `start`, and `end`.

```html
<z-input-date-range id="trip" cls="z-input-fake justify-between"></z-input-date-range>

<script>
  document.getElementById('trip').addEventListener('z-input-date-range:change', event => {
    const { value, start, end } = event.detail;

    console.log(value, start, end);
  });
</script>
```

### Prepopulating values

Set `value` to a start and end date separated by a comma.

```html
<z-input-date-range
  cls="z-input-fake justify-between"
  value="2026-03-05,2026-03-12"
></z-input-date-range>
```

> **Note:** The field keeps its range until a new end is picked. If you pick only a start and then close the dropdown, that pick is discarded.

### Customize display format

Use `display-format` to change how each date shows in the field. It uses the same tokens as `<z-input-date>`; the submitted value stays `YYYY-MM-DD`.

```html
<z-input-date-range
  cls="z-input-fake justify-between"
  display-format="MMMM DD, YYYY"
  value="2026-03-05,2026-03-12"
></z-input-date-range>
```

### Disabled dates and limits

Calendar attributes such as `min`, `max`, `disabled-dates`, `marked-dates`, and `jumpable` are passed to the calendar in the dropdown. A range can't include a disabled date.

```html
<z-input-date-range
  cls="z-input-fake justify-between"
  view-date="2026-03-01"
  min="2026-03-02"
  max="2026-03-28"
  disabled-dates="2026-03-14,2026-03-15"
></z-input-date-range>
```

### Disable input

Add the `disabled` attribute to disable the field.

```html
<z-input-date-range
  cls="z-input-fake justify-between"
  value="2026-03-05,2026-03-12"
  disabled
></z-input-date-range>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `display-format` | `string` | `'MMM DD, YYYY'` | — | Display format for each date in the field (default `MMM DD, YYYY`); the submitted value stays ISO. |

### Inherited from `BaseCalendarMixin`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `today` | `boolean` | `false` | `BaseCalendarMixin` | Selects today's date on initialization when no `value` is given. |
| `jumpable` | `boolean` | `false` | `BaseCalendarMixin` | Replaces the prev/next month buttons with a month select and a four-digit year input, each with its own stepper buttons. |
| `starts-with` | `number` | `0` | `BaseCalendarMixin` | First day of the week, from 0 (Sunday) to 6 (Saturday). |
| `disabled-dates` | `string` | `''` | `BaseCalendarMixin` | Comma-separated ISO dates (YYYY-MM-DD) that cannot be selected. |
| `marked-dates` | `string` | `''` | `BaseCalendarMixin` | Comma-separated ISO dates (YYYY-MM-DD) rendered with an indicator dot. |
| `view-date` | `string` | `new Date().toISOString().split('T')[0]` | `BaseCalendarMixin` | ISO date (YYYY-MM-DD) whose month is displayed; defaults to today in UTC. |
| `min` | `string` | `''` | `BaseCalendarMixin` | Earliest selectable date (ISO, inclusive). |
| `max` | `string` | `''` | `BaseCalendarMixin` | Latest selectable date (ISO, inclusive). |
| `weekday-format` | `'long' \| 'short' \| 'narrow'` | `'short'` | `BaseCalendarMixin` | Length of the weekday names in the header: `long`, `short`, or `narrow`. |
| `lang` | `string` | `'en-us'` | `BaseCalendarMixin` | BCP-47 locale for month names, weekday names, and day labels. |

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

Default `cls` target: `button`. Default `stl` target: `button`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `button` | — | ✓ | ✓ | The trigger button showing the formatted range. |
| `button-text` | — | ✓ | ✓ | Text span inside the trigger. |
| `calendar` | — | ✓ | ✓ | The `z-calendar-range` inside the dropdown. |
| `dropdown` | `z-dropdown z-datepicker-dropdown` | ✓ | ✓ | The floating picker panel (default `z-dropdown z-datepicker-dropdown`). |
| `host-inner` | — | ✓ | ✓ | Rendered root wrapper. |
| `icon` | — | ✓ | ✓ | Trigger icon slot (calendar icon). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-datepicker-spacing` | `1rem` | `.z-datepicker-dropdown` | `margin-block-start`, `padding` | Spacing between the calendar and the time section. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `button-label` | `Select date range` | Accessible label of the trigger button. |
| `dialog-label` | `Date range picker` | Accessible label of the picker dropdown. |
| `placeholder` | `Select a date range` | Trigger text when no range is selected. |
| `selected` | `selected` | Word announced before the selected range in the trigger label. |
| `separator` | ` – ` | Text between the start and end date in the field (default ` – `). |

## Icon Keys

| Key | Used in | Description |
| --- | --- | --- |
| `calendar` | `icon` | Default trigger icon. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-input-date-range:change` | — | `{ value: string; start: string; end: string }` | Fires when a complete range is picked or the range is cleared. Detail: `value` (`YYYY-MM-DD,YYYY-MM-DD` or empty), `start`, and `end`. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `clear()` | — | `void` | Clears the range. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-part` | `button`, `dropdown` | `descendant` | `marker` | Marks the dropdown panel in adopted server-rendered DOM (`data-part="dropdown"`). |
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
| `.z-datepicker-dropdown` | `element` | `.z-datepicker` | The date picker dropdown panel. |
| `.z-datepicker-time` | `element` | `.z-datepicker` | The time selection section under the calendar. |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-expanded="${this.$open}"`, `aria-haspopup="dialog"`, `aria-label="${this.buttonLabel}"` | Trigger: `aria-haspopup="dialog"`, `aria-expanded`, labeled by `button-label`. |
| `button-text` | — | Formatted range text; no ARIA attributes. |
| `calendar` | — | Calendar range grid (inherits the calendar accessibility model). |
| `dropdown` | `aria-label="${this.getI18nText('dialog-label', this.defaultI18n)}"`, `role="dialog"` | Picker panel: `role="dialog"` labeled by `dialog-label`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `icon` | — | Trigger icon; no ARIA attributes. |

> The trigger label includes the selected range when one is set.

> Picking the end closes the dropdown and returns focus to the trigger; Escape closes it too.

## Notes

- The field keeps its range until a new end is picked. Closing the dropdown after picking only a start (outside click or Escape) discards that pick.
- `value` takes `YYYY-MM-DD,YYYY-MM-DD` (a reversed pair is sorted). With `name`, it submits as `name[]` twice (start, end).
- Calendar attributes (`min`, `max`, `disabled-dates`, `marked-dates`, `jumpable`, `starts-with`, `lang`, …) apply here through the shared calendar base.
- The dropdown positions with Floating UI; `floating` tunes offset/shift.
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

- [Calendar Range](https://0build.dev/docs/components/calendar-range.md)
- [Date Input](https://0build.dev/docs/components/input-date.md)
