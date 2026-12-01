# Calendar — Accessibility

> Part of the [Calendar](https://next.0build.dev/docs/components/calendar.md) reference.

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

> Roving tabindex: only the selected day (or today when nothing is selected) is tabbable; arrow keys move focus within the grid.

> The grid combines `role="application"` on the root with grid, row, columnheader, and gridcell semantics.
