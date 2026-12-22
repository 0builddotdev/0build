# Calendar — CSS Variables

> Part of the [Calendar](https://0build.dev/docs/components/calendar.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-cal-cell-active-bg` | `var(--z-primary)` | `.z-cal table tbody tr td.z-active button` | `background-color` | Background color of the selected day button. |
| `--z-cal-cell-active-bg-o` | `100%` | `.z-cal table tbody tr td.z-active button` | `background-color` | Opacity applied to the selected day background. |
| `--z-cal-cell-active-color` | `var(--z-primary-f)` | `.z-cal table tbody tr td.z-active button` | `color` | Text color of the selected day. |
| `--z-cal-cell-active-color-o` | `100%` | `.z-cal table tbody tr td.z-active button` | `color` | Opacity applied to the selected day text color. |
| `--z-cal-cell-body-font-size` | `1rem` | `.z-cal table tbody tr td` | `font-size` | Font size of the day numbers. |
| `--z-cal-cell-header-color` | `var(--z-muted-f)` | `.z-cal table thead th` | `color` | Text color of the weekday headers. |
| `--z-cal-cell-header-color-o` | `100%` | `.z-cal table thead th` | `color` | Opacity applied to the weekday header text color. |
| `--z-cal-cell-header-font-size` | `0.875rem` | `.z-cal table thead th` | `font-size` | Font size of the weekday headers. |
| `--z-cal-cell-hover-bg` | `var(--z-accent)` | `.z-cal table tbody tr td button:hover` | `background-color` | Background color of day buttons on hover. |
| `--z-cal-cell-hover-bg-o` | `var(--z-accent-o)` | `.z-cal table tbody tr td button:hover` | `background-color` | Opacity applied to the hover background color. |
| `--z-cal-cell-hover-color` | `var(--z-accent-f)` | `.z-cal table tbody tr td button:hover` | `color` | Text color of day buttons on hover. |
| `--z-cal-cell-hover-color-o` | `100%` | `.z-cal table tbody tr td button:hover` | `color` | Opacity applied to the hover text color. |
| `--z-cal-cell-oom-color` | `var(--z-muted-f)` | `.z-cal table tbody tr td.z-cal-oom button` | `color` | Text color of outside-month days. |
| `--z-cal-cell-oom-color-o` | `100%` | `.z-cal table tbody tr td.z-cal-oom button` | `color` | Opacity applied to the outside-month day text color. |
| `--z-cal-cell-padding` | `0` | `.z-cal table tbody tr td` | `padding` | Padding inside day cells. |
| `--z-cal-cell-preview-end-border-color` | `var(--z-primary)` | `.z-cal table tbody tr td.z-cal-range-preview:is(.z-cal-range-start, .z-cal-range-end):not(.z-active) button` | `outline` | Dashed outline color of the previewed end day, mixed with transparency using `--z-cal-cell-preview-end-border-color-o`. |
| `--z-cal-cell-preview-end-border-color-o` | `60%` | `.z-cal table tbody tr td.z-cal-range-preview:is(.z-cal-range-start, .z-cal-range-end):not(.z-active) button` | `outline` | Opacity percentage of the previewed end day outline. |
| `--z-cal-cell-radius` | `var(--z-global-radius)` | `.z-cal table tbody tr td` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius of day cells. |
| `--z-cal-cell-size` | `2.5rem` | `.z-cal` | `height`, `max-width`, `width` | Width and height of each day cell; also constrains the calendar's max width. |
| `--z-cal-divider-cell-margin-bottom` | `0.25rem` | `.z-cal-divider table tbody tr td` | `margin-block-end` | Bottom margin of cells in the divider variant. |
| `--z-cal-divider-table-body-row-gap` | `0.25rem` | `.z-cal-divider table tbody` | `gap` | Row gap of the divider variant's body. |
| `--z-cal-divider-table-row-border-color` | `var(--z-border)` | `.z-cal-divider table tbody tr` | `border-color` | Row border color in the divider variant. |
| `--z-cal-divider-table-row-border-color-o` | `var(--z-border-o)` | `.z-cal-divider table tbody tr` | `border-color` | Opacity applied to divider row borders. |
| `--z-cal-divider-table-row-border-width` | `1px` | `.z-cal-divider table tbody tr` | `border-bottom-width` | Bottom border width of divider rows. |
| `--z-cal-header-column-gap` | `0.5rem` | `.z-cal-header` | `column-gap` | Gap between header items. |
| `--z-cal-hover-duration` | `150ms` | `.z-cal table tbody tr td button:hover` | `transition-duration` | Duration of the day-button hover transition. |
| `--z-cal-jumper-column-gap` | `0.5rem` | `.z-cal-jumper` | `column-gap` | Gap between jumper groups. |
| `--z-cal-jumper-input-width` | `3rem` | `.z-cal-jumper` | — | Width token for the jumper's year input; declared in the jumper scope but not consumed by any current rule. |
| `--z-cal-marked-bg` | `var(--z-info)` | `.z-cal-marked` | `background-color` | Background tint of marked cells. |
| `--z-cal-marked-bg-o` | `4%` | `.z-cal-marked` | `background-color` | Opacity applied to the marked-cell tint. |
| `--z-cal-marked-border-color` | `var(--z-info)` | `.z-cal-marked` | `border` | Border color of marked cells. |
| `--z-cal-marked-border-color-o` | `32%` | `.z-cal-marked` | `border` | Opacity applied to the marked-cell border color. |
| `--z-cal-marked-dot-color` | `var(--z-info)` | `.z-cal-marked` | `background-color` | Color of the marked-date indicator dot. |
| `--z-cal-marked-dot-color-o` | `100%` | `.z-cal-marked` | `background-color` | Opacity applied to the indicator dot color. |
| `--z-cal-marked-dot-offset` | `0.75rem` | `.z-cal-marked::after` | `transform` | Position offset of the marked-date indicator dot. |
| `--z-cal-marked-dot-size` | `0.25rem` | `.z-cal-marked` | `height`, `width` | Width and height of the indicator dot. |
| `--z-cal-range-bg` | `var(--z-primary)` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `background-color` | Range band base color (z-calendar-range), mixed with transparency using `--z-cal-range-bg-o`. |
| `--z-cal-range-bg-o` | `12%` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `background-color` | Range band opacity percentage (12% by default, 6% for the preview). |
| `--z-cal-range-radius` | `var(--z-cal-cell-radius)` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius where the range band wraps at the start or end of a week row. |
| `--z-cal-table-body-row-gap` | `0.5rem` | `.z-cal table tbody` | `gap` | Gap between week rows. |
| `--z-cal-table-cell-gap` | `0.125rem` | `.z-cal table tbody tr, .z-cal table thead tr` | `gap`, `inset-inline` | Gap between cells within a row. |
| `--z-cal-table-row-gap` | `0.5rem` | `.z-cal table` | `gap` | Gap between the table's header and body sections. |
| `--z-cal-title-font-weight` | `500` | `.z-cal-title` | `font-weight` | Font weight of the month and year title. |
