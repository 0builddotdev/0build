# Calendar (`<z-calendar>`)

> Accessible date grid with keyboard navigation, a month/year jumper, marked and disabled dates, and i18n/icon overrides.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `BaseCalendarMixin`, `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

You can build your calendar manually using server-side rendering with the following classes, or use our web components that have been built from scratch with the `<z-calendar>` markup.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar></z-calendar>
  </div>
</div>
```

### Setting the current day

To automatically set today's date as the active date in the calendar, use the `today` attribute. This will highlight the current day in the calendar, making it easy for users to quickly identify the current date.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar today></z-calendar>
  </div>
</div>
```

### Enabling month and year selection

To allow month and year selection, use the `jumpable` attribute. This will enable a dropdown menu for selecting the month and a text input field for entering the year, allowing users to quickly "jump" to a specific date.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar jumpable></z-calendar>
  </div>
</div>
```

### Setting the starting day of the week

To customize the starting day of the week in the calendar, use the `starts-with` attribute. This allows you to specify whether the week should start on Sunday (0) or Monday (1).

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar starts-with="1"></z-calendar>
  </div>
</div>
```

### Disabling specific dates

To disable specific dates in the calendar, use the `disabled-dates` attribute. This attribute accepts a comma-separated list of dates.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar
      disabled-dates="2022-07-25,2022-08-01,2022-08-15"
      view-date="2022-07-01"
    ></z-calendar>
  </div>
</div>
```

### Marking specific dates

To add an indicator to specific dates in the calendar, use the `marked-dates` attribute. This attribute accepts a comma-separated list of dates.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar
      marked-dates="2022-07-25,2022-08-01,2022-08-15"
      view-date="2022-07-01"
    ></z-calendar>
  </div>
</div>
```

### Setting the view date

To customize the initial view date of the calendar, use the `view-date` attribute. By default, the calendar will display the current date.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar view-date="2023-06-30"></z-calendar>
  </div>
</div>
```

### Setting the minimum and maximum date

To set the minimum and maximum date that can be selected in the calendar, use the `min` and `max` attributes. g.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar
      min="2022-01-01"
      max="2022-12-31"
      view-date="2022-07-01"
    ></z-calendar>
  </div>
</div>
```

### Setting the current value

To set the current value of the calendar, use the `value` attribute. g.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="
      --border-w: 1px;
      --border: var(--z-border);
      --border-o: var(--z-border-o);
      --p: 3;
    "
  >
    <z-calendar value="2022-07-01"></z-calendar>
  </div>
</div>
```

### Capturing values

There are several ways to capture values from the `<z-calendar>` component. The simplest approach is to add a `name` attribute to the component.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-calendar name="calendar" form="my-form"></z-calendar>
```

## Attributes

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
| `value` | `string` | `''` | `InputMixin` | Initially selected date (YYYY-MM-DD); also sets the month shown on initialization. |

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
| `button-marked` | `z-nothing` | ✓ | — | Class on the buttons of marked dates. |
| `button-outside-month` | `z-nothing` | ✓ | — | Class on the buttons of outside-month days. |
| `button-selected` | `z-nothing` | ✓ | — | Class on the selected day's button. |
| `button-today` | `z-nothing` | ✓ | — | Class on today's button. |
| `day` | — | ✓ | ✓ | Day cell wrapper; carries selected, today, marked, and outside-month state classes. |
| `day-button` | — | ✓ | ✓ | Focusable button inside each day cell. |
| `day-marked` | `z-cal-marked` | ✓ | — | Class on cells whose date is listed in `marked-dates`. |
| `day-outside-month` | `z-cal-oom` | ✓ | — | Class on cells belonging to the previous or next month. |
| `day-selected` | `z-active` | ✓ | — | Class on the selected day cell. |
| `day-today` | `z-nothing` | ✓ | — | Class on today's day cell. |
| `grid` | — | ✓ | ✓ | Table laying out the weekday header and week rows. |
| `header` | `z-cal-header` | ✓ | ✓ | Month navigation bar above the grid. |
| `host-inner` | `z-cal` | ✓ | ✓ | Outer calendar wrapper; the default `cls` and `stl` target. |
| `jumper` | `z-cal-jumper` | ✓ | ✓ | Month and year stepper container shown when `jumpable` is set. |
| `jumper-button` | `z-button z-button-secondary z-button-icon z-button-small` | ✓ | ✓ | Stepper button shared by the month and year groups. |
| `jumper-month` | `z-cal-jumper-month` | ✓ | ✓ | Month group: stepper buttons around the month select. |
| `jumper-year` | `z-cal-jumper-year` | ✓ | ✓ | Year group: stepper buttons around the year input. |
| `month-select` | `z-select z-form-small` | ✓ | ✓ | Dropdown of month names. |
| `next-button` | `z-button z-button-secondary z-button-icon z-button-small` | ✓ | ✓ | Button that steps to the next month. |
| `previous-button` | `z-button z-button-secondary z-button-icon z-button-small` | ✓ | ✓ | Button that steps to the previous month. |
| `title` | `z-cal-title` | ✓ | ✓ | Month and year label, or the jumper when `jumpable` is set. |
| `week` | — | ✓ | ✓ | Row of seven day cells. |
| `weekday` | — | ✓ | ✓ | Single weekday header cell. |
| `weekdays` | — | ✓ | ✓ | Header row of weekday names. |
| `year-input` | `z-input z-form-small` | ✓ | ✓ | Four-digit year input. |

## Reference inventories

- [CSS Variables (38)](https://next.0build.dev/docs/components/calendar/css-vars.md)
- [CSS Classes (12)](https://next.0build.dev/docs/components/calendar/css-classes.md)
- [Accessibility (15 ARIA parts)](https://next.0build.dev/docs/components/calendar/accessibility.md)

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `next-month` | `Next month` | Accessible label of the next-month button in the header and jumper. |
| `next-year` | `Next year` | Accessible label of the jumper's next-year button. |
| `prev-month` | `Previous month` | Accessible label of the previous-month button in the header and jumper. |
| `prev-year` | `Previous year` | Accessible label of the jumper's previous-year button. |
| `select-month` | `Select month` | Accessible label of the month dropdown. |
| `select-year` | `Select year` | Accessible label of the year input. |

## Icon Keys

| Key | Used in | Description |
| --- | --- | --- |
| `chevron-left` | `jumper-button`, `previous-button` | Icon on the previous-month and jumper stepper buttons. |
| `chevron-right` | `jumper-button`, `next-button` | Icon on the next-month and jumper stepper buttons. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-calendar:change` | — | `{ value: string \| string[] }` | Fires when the selected date changes; `detail.value` carries the ISO date string. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-iso` | — | `descendant` | `marker` | Full ISO timestamp bound to each day button; used for keyboard navigation and selection. |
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

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowLeft` / `ArrowRight` | Move focus to the previous / next enabled day. | Focus is on a day button |
| `ArrowUp` / `ArrowDown` | Move focus to the same weekday in the previous / next week, skipping disabled days. | Focus is on a day button |
| `Home` / `End` | Move focus to the first / last enabled day of the week. | Focus is on a day button |
| `PageUp` / `PageDown` | Step to the previous / next month. | Focus is on a day button |
| `Ctrl+PageUp` / `Ctrl+PageDown` / `Meta+PageUp` / `Meta+PageDown` | Step to the previous / next year. | Focus is on a day button |
| `Enter` / ` ` | Select the focused day. | Focus is on a day button |

## Notes

- Dates are parsed and emitted in UTC (YYYY-MM-DD) to prevent timezone off-by-one shifts.
- Selecting an outside-month day steps the view to that month.
- The grid always renders 6 weeks, so the height stays fixed across months.
- Built-in CSS skeleton reserves layout space automatically before JS upgrades (`skeleton.css`): header, weekday row and 6 weeks, including the `z-cal-divider` variant when it is set through `cls`.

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
