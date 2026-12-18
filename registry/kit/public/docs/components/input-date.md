# Date Input (`<z-input-date>`)

> Date picker combining a trigger button with the calendar dropdown, optional time selection, and formatted display values.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `BaseCalendarMixin`, `DropdownMixin`, `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

The Input Date component is a web component built from scratch to allow users to easily select date and time. To get started, simply use the `<z-input-date>` markup in your HTML code.

```html
<z-input-date cls="z-input-fake justify-between"></z-input-date>
```

### Capturing values

There are several ways to capture values from the `<z-input-date>` component. The simplest approach is to add a `name` attribute to the component.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-input-date cls="z-input-fake justify-between" name="date" form="my-form"></z-input-date>
```

### Prepopulating values

To prepopulate the Input Date component with an existing value, simply pass the `value` attribute with a `YYYY-MM-DD` or `YYYY-MM-DDTHH:MM` format. To prepopulate with current date and time, just use the `today` attribute and it will automatically set the current date and time as the default value.

```html
<z-input-date cls="z-input-fake justify-between" value="2023-06-30T20:00" with-time></z-input-date>

<div class="mt" style="--mt: 4">
  <z-input-date cls="z-input-fake justify-between" today with-time></z-input-date>
</div>
```

### Customize display format

Pass a format string built from these tokens to the `display-format` attribute (default `MMMM DD, YYYY`). Only the displayed text changes; the submitted value stays ISO. Month and weekday names follow `lang`.

| Token | Output | Example |
| --- | --- | --- |
| `YYYY` | 4-digit year | 2026 |
| `YY` | 2-digit year | 26 |
| `MMMM` | Month name | December |
| `MMM` | Short month name | Dec |
| `MM` | Month, zero-padded | 01–12 |
| `M` | Month | 1–12 |
| `dddd` | Weekday name | Friday |
| `ddd` | Short weekday name | Fri |
| `Do` | Day with ordinal suffix (English `lang` only) | 1st, 22nd |
| `DD` | Day, zero-padded | 01–31 |
| `D` | Day | 1–31 |
| `HH` | Hour, 24h, zero-padded | 00–23 |
| `H` | Hour, 24h | 0–23 |
| `hh` | Hour, 12h, zero-padded | 01–12 |
| `h` | Hour, 12h | 1–12 |
| `mm` | Minutes, zero-padded | 00–59 |
| `m` | Minutes | 0–59 |
| `A` | AM/PM | PM |
| `a` | am/pm | pm |

Any other character is printed as-is. There is no escape syntax, so literal text containing a token letter (for example the `a` in `at`) is replaced. With `with-time`, the time (`h:mm A` or `HH:mm`, depending on `clock`) is appended automatically, so `display-format` only needs the date part.

```html
<z-input-date cls="z-input-fake justify-between" display-format="YYYY/MM/DD"></z-input-date>
```

### Size modifiers

There are several size modifiers available. Just add one of the following classes to the `cls` attribute to make the input smaller or larger.

```html
<z-input-date cls="z-input-fake z-form-xsmall justify-between"></z-input-date>

<div class="mt" style="--mt: 4">
  <z-input-date cls="z-input-fake z-form-small justify-between"></z-input-date>
</div>

<div class="mt" style="--mt: 4">
  <z-input-date cls="z-input-fake z-form-medium justify-between"></z-input-date>
</div>

<div class="mt" style="--mt: 4">
  <z-input-date cls="z-input-fake z-form-large justify-between"></z-input-date>
</div>
```

### Disable input

To prevent user input, add the `disabled` attribute to the `<z-input-date>` element. This will disable the component, making it impossible for users to enter or modify its value.

```html
<z-input-date cls="z-input-fake justify-between" disabled></z-input-date>
```

### Error state

To indicate an error state in the form, simply add the `.z-form-danger` class to the `cls` attribute. This will apply a "danger" state to the component, providing visual feedback to the user.

```html
<div class="space-y" style="--space-y: 2">
  <label class="z-form-label color display-block" style="--color: var(--z-danger)"> Date </label>
  <z-input-date cls="z-input-fake z-form-danger justify-between"></z-input-date>
  <p class="z-form-help color" style="--color: var(--z-danger)">This field is required.</p>
</div>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `display-format` | `string` | `'MMMM DD, YYYY'` | — | Display format for the trigger text (default `MMMM DD, YYYY`); the submitted value stays ISO. |
| `with-time` | `boolean` | `false` | — | Adds time selection below the calendar. |
| `clock` | `'12h' \| '24h'` | `'12h'` | — | Time notation when `with-time` is set: `12h` (default) or `24h`. |
| `require-time` | `boolean` | `false` | — | Requires a time before the value commits (with `with-time`). |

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
| `button` | — | ✓ | — | The trigger button showing the formatted date. |
| `button-text` | — | ✓ | ✓ | Text span inside the trigger. |
| `calendar` | — | ✓ | ✓ | The calendar grid inside the dropdown. |
| `dropdown` | `z-dropdown z-datepicker-dropdown` | ✓ | ✓ | The floating picker panel (default `z-dropdown z-datepicker-dropdown`). |
| `host-inner` | — | ✓ | — | Rendered root wrapper. |
| `icon` | — | ✓ | ✓ | Trigger icon slot (calendar icon). |
| `time` | — | ✓ | ✓ | The time input inside the time section. |
| `time-wrapper` | `z-datepicker-time` | ✓ | ✓ | Time selection section (default `z-datepicker-time`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-datepicker-spacing` | `1rem` | `.z-datepicker-dropdown` | `margin-block-start`, `padding` | Spacing between the calendar and the time section. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `button-label` | `Select date` | Accessible label of the trigger button. |
| `dialog-label` | `Date picker` | Accessible label of the picker dropdown. |
| `placeholder` | `Select a date` | Trigger text when no date is selected. |
| `placeholder-with-time` | `Select a date and time` | Trigger text when no date/time is selected and `with-time` is set. |
| `selected` | `selected` | Suffix announced for the selected day. |

## Icon Keys

| Key | Used in | Description |
| --- | --- | --- |
| `calendar` | `icon` | Default trigger icon. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-input-date:change` | — | `{ value: string \| string[] }` | Fires when the committed date/time changes; `detail.value` carries the ISO value. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-part` | `dropdown` | `descendant` | `marker` | Marks the dropdown panel in adopted server-rendered DOM (`data-part="dropdown"`). |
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
| `.z-datepicker-time` | `state` | `.z-datepicker` | The time selection section under the calendar. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Escape` | Closes the picker dropdown. | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-expanded="${this.$open}"`, `aria-haspopup="dialog"`, `aria-label="${this.buttonLabel}"` | Trigger: `aria-haspopup="dialog"`, `aria-expanded`, labeled by `button-label`. |
| `button-text` | — | Formatted date text; no ARIA attributes. |
| `calendar` | — | Calendar grid (inherits the calendar accessibility model). |
| `dropdown` | `aria-label="${ariaLabel}"`, `role="dialog"` | Picker panel: `role="dialog"` labeled by `dialog-label`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `icon` | — | Trigger icon; no ARIA attributes. |
| `time` | — | Time input; no static ARIA attributes. |
| `time-wrapper` | — | Time section; no ARIA attributes. |

> The calendar inside the dropdown keeps the full calendar keyboard model (arrows, PageUp/PageDown, Home/End).

> The submitted value is ISO (`YYYY-MM-DD`, with time when enabled); only the display is formatted.

## Notes

- Calendar attributes (`min`, `max`, `disabled-dates`, `marked-dates`, `jumpable`, `lang`, …) apply here through the shared calendar base.
- The dropdown positions with Floating UI; `floating` tunes offset/shift.
- Built-in CSS skeleton reserves layout space automatically before JS upgrades (`skeleton.css`); no manual height wrapper is needed.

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

- [Calendar](https://0build.dev/docs/components/calendar.md)
- [Time Input](https://0build.dev/docs/components/input-time.md)
