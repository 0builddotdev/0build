# Calendar Range (`<z-calendar-range>`)

> Calendar for picking a start and end date, with a live preview while picking the end and a continuous range band.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `Calendar`, `BaseCalendarMixin`, `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

The `<z-calendar-range>` component picks a start and an end date. Click the first day, then the last. While you pick the end, hovering or moving with the arrow keys previews the range. Clicking an earlier day than the start swaps them, and a third click starts a new range.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); --p: 3"
  >
    <z-calendar-range></z-calendar-range>
  </div>
</div>
```

### Capturing values

Add a `name` attribute to submit the range with a form. It is sent as `name[]` twice: the start, then the end. Nothing is sent while only a start is picked.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-calendar-range name="stay" form="my-form"></z-calendar-range>
```

To react to changes, listen for `z-calendar-range:change`. `event.detail` has `value` (`YYYY-MM-DD,YYYY-MM-DD`, empty while only a start is picked), `start`, and `end`.

```html
<z-calendar-range id="stay"></z-calendar-range>

<script>
  document.getElementById('stay').addEventListener('z-calendar-range:change', event => {
    const { value, start, end } = event.detail;

    console.log(value, start, end);
  });
</script>
```

### Prepopulating values

Set `value` to a start and end date separated by a comma. The calendar opens on the month of the start date. A reversed pair is sorted for you.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); --p: 3"
  >
    <z-calendar-range value="2026-03-05,2026-03-12"></z-calendar-range>
  </div>
</div>
```

### Disabled dates and limits

`disabled-dates`, `min`, and `max` work the same as on `<z-calendar>`. A range can never include a disabled date: if the second click would cross one, it starts a new range there instead.

```html
<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); --p: 3"
  >
    <z-calendar-range
      view-date="2026-03-01"
      min="2026-03-02"
      max="2026-03-28"
      disabled-dates="2026-03-14,2026-03-15"
    ></z-calendar-range>
  </div>
</div>
```

### Range color

The band between the start and end is drawn on the day cells. Change it with `--z-cal-range-bg` and its opacity `--z-cal-range-bg-o` on the range cells. The start and end days use the regular selected-day style.

```html
<style>
  .range-success :is(.z-cal-in-range, .z-cal-range-start, .z-cal-range-end) {
    --z-cal-range-bg: var(--z-success);
    --z-cal-range-bg-o: 20%;
  }
</style>

<div class="display-flex justify-center">
  <div
    class="z-rounded z-shadow border-w border/o p"
    style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); --p: 3"
  >
    <z-calendar-range class="range-success" value="2026-03-09,2026-03-20"></z-calendar-range>
  </div>
</div>
```

### Clearing the range

Call `clear()` to remove the range, or set `value` to replace it. Both update the calendar and fire `z-calendar-range:change`.

```html
<z-calendar-range id="stay" value="2026-03-05,2026-03-12"></z-calendar-range>

<script>
  const stay = document.getElementById('stay');

  stay.clear();
  stay.value = '2026-04-01,2026-04-07';
</script>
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
| `button-marked` | `z-nothing` | ✓ | — | Class on the buttons of marked dates. |
| `button-outside-month` | `z-nothing` | ✓ | — | Class on the buttons of outside-month days. |
| `button-selected` | `z-nothing` | ✓ | — | Class on the selected day's button. |
| `button-today` | `z-nothing` | ✓ | — | Class on today's button. |
| `day` | — | ✓ | ✓ | Day cell wrapper; carries selected, today, marked, and outside-month state classes. |
| `day-button` | — | ✓ | ✓ | Focusable button inside each day cell. |
| `day-in-range` | — | ✓ | — | Class on day cells strictly between the start and end (default `z-cal-in-range`); draws the range band. |
| `day-marked` | `z-cal-marked` | ✓ | — | Class on cells whose date is listed in `marked-dates`. |
| `day-outside-month` | `z-cal-oom` | ✓ | — | Class on cells belonging to the previous or next month. |
| `day-range-end` | — | ✓ | — | Class on the last day cell of the range or preview (default `z-cal-range-end`). |
| `day-range-preview` | — | ✓ | — | Class on cells of the hover/focus preview while the end is being picked (default `z-cal-range-preview`). |
| `day-range-start` | — | ✓ | — | Class on the first day cell of the range or preview (default `z-cal-range-start`). |
| `day-selected` | `z-active` | ✓ | — | Class on the start and end day cells (default `z-active`). |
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

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-cal-range-bg` | `var(--z-primary)` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `background-color` | Range band base color (z-calendar-range), mixed with transparency using `--z-cal-range-bg-o`. |
| `--z-cal-range-bg-o` | `12%` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `background-color` | Range band opacity percentage (12% by default, 6% for the preview). |
| `--z-cal-range-radius` | `var(--z-cal-cell-radius)` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius where the range band wraps at the start or end of a week row. |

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
| `z-calendar-range:change` | — | `{ value: string; start: string; end: string }` | Fires when the value changes, including when a new start clears a complete range. Detail: `value` (`YYYY-MM-DD,YYYY-MM-DD`, empty while only a start is picked), `start`, and `end`. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `clear()` | — | `void` | Clears the range. |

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

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-active` | `state` | `.z-cal-in-range` | State class on the start and end day cells. |
| `.z-cal` | `state` | `.z-cal-in-range` | Root calendar class. |
| `.z-cal-in-range` | `root` | `z-calendar-range` | Range state (z-calendar-range): day cells between the range start and end; draws the range band. |
| `.z-cal-range-end` | `modifier` | `.z-cal-in-range` | Range state (z-calendar-range): the last day cell of the range or preview. |
| `.z-cal-range-preview` | `modifier` | `.z-cal-in-range` | Range state (z-calendar-range): cells of the hover/focus preview while the end is being picked. |
| `.z-cal-range-start` | `modifier` | `.z-cal-in-range` | Range state (z-calendar-range): the first day cell of the range or preview. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowLeft` / `ArrowRight` | Move focus to the previous / next enabled day. | Focus is on a day button |
| `ArrowUp` / `ArrowDown` | Move focus to the same weekday in the previous / next week, skipping disabled days. | Focus is on a day button |
| `Home` / `End` | Move focus to the first / last enabled day of the week. | Focus is on a day button |
| `PageUp` / `PageDown` | Step to the previous / next month. | Focus is on a day button |
| `Ctrl+PageUp` / `Ctrl+PageDown` / `Meta+PageUp` / `Meta+PageDown` | Step to the previous / next year. | Focus is on a day button |
| `Enter` / ` ` | Select the focused day. | Focus is on a day button |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `day` | `aria-selected="dynamic"`, `role="gridcell"` | Day cell (gridcell) whose `aria-selected` reflects selection. |
| `day-button` | `aria-disabled="dynamic"`, `aria-label="dynamic"`, `aria-pressed="dynamic"` | Day button with a full-date aria-label, `aria-pressed` for selection, and `aria-disabled` for unavailable dates. |
| `header` | — | Month navigation bar. |
| `host-inner` | `aria-label="Calendar"`, `role="application"` | Calendar root with `role="application"` and a static aria-label. |
| `jumper` | — | Jumper container. |
| `jumper-button` | `aria-label="dynamic"` | Stepper button labelled by the prev/next month or year i18n text. |
| `jumper-month` | — | Month stepper group. |
| `jumper-year` | — | Year stepper group. |
| `month-select` | `aria-label="dynamic"` | Month dropdown labelled by `select-month`. |
| `next-button` | `aria-label="dynamic"` | Next-month button labelled by `next-month`. |
| `previous-button` | `aria-label="dynamic"` | Previous-month button labelled by `prev-month`. |
| `title` | — | Month and year title container. |
| `week` | `role="row"` | Week row (`role="row"`). |
| `weekday` | `role="columnheader"` | Weekday header cell (`role="columnheader"`). |
| `year-input` | `aria-label="dynamic"` | Year input labelled by `select-year`. |

> Only one day is tabbable: the last clicked day, else the start, the end, today, or the first enabled day of the month.

> The start and end days are announced as selected; days between them carry no extra announcement.

> The grid keeps the calendar's `role="application"`, grid, row, columnheader, and gridcell semantics.

## Notes

- The first click sets the start, the second the end (swapped if earlier), and a third starts a new range. Clicking the start again makes a one-day range.
- A range can't include a disabled date: a click that would cross one starts a new range there instead.
- With `name`, the range submits as `name[]` twice (start, end). Nothing submits while only a start is picked.
- All calendar attributes (`min`, `max`, `disabled-dates`, `marked-dates`, `jumpable`, `starts-with`, `lang`, …) work the same as on `z-calendar`.
- Dates are parsed and emitted in UTC (YYYY-MM-DD) to prevent timezone off-by-one shifts.
- Built-in CSS skeleton reserves layout space automatically before JS upgrades (`skeleton.css`): header, weekday row and 6 weeks, including the `z-cal-divider` variant when it is set through `cls`.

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
- [Date Range Input](https://0build.dev/docs/components/input-date-range.md)
- [Date Input](https://0build.dev/docs/components/input-date.md)
