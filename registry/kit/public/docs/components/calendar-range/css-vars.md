# Calendar Range — CSS Variables

> Part of the [Calendar Range](https://0build.dev/docs/components/calendar-range.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-cal-range-bg` | `var(--z-primary)` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `background-color` | Range band base color (z-calendar-range), mixed with transparency using `--z-cal-range-bg-o`. |
| `--z-cal-range-bg-o` | `12%` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `background-color` | Range band opacity percentage (12% by default, 6% for the preview). |
| `--z-cal-range-radius` | `var(--z-cal-cell-radius)` | `.z-cal table tbody tr td.z-cal-in-range, .z-cal table tbody tr td.z-cal-range-start, .z-cal table tbody tr td.z-cal-range-end` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` | Corner radius where the range band wraps at the start or end of a week row. |
