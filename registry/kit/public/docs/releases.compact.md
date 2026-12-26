# Release Notes

> Token-efficient changelog index for 0build (latest: `v0.9.5`).

- [Full changelog (6)](https://0build.dev/docs/releases.md)
- [Releases JSON](https://0build.dev/registry/releases.json)

## Versions

- [v0.9.5 — Mobile Number Input Fix](https://0build.dev/docs/releases/0.9.5.md) (2026-12-26): Fixes `<z-input-number>` double-counting on rapid mobile taps and hardens touch press-and-hold behavior on iOS and Android.
  - Fixed `<z-input-number>` counting twice on mobile taps when synthetic `click` arrives after `pointerup`.
  - Hardened touch press-and-hold: ignores non-primary multi-touch contacts, prevents iOS callout/selection and active-hold context menus, and stops repeating on window blur.
- [v0.9.4 — Number & File Inputs, Date Ranges, Custom Scrollbar](https://0build.dev/docs/releases/0.9.4.md) (2026-12-22): New `<z-input-number>`, headless `<z-input-file>`, date range picking with `<z-calendar-range>` and `<z-input-date-range>`, and `<z-scroll>`, a custom scrollbar that looks the same on every OS and browser. All come with skeletons and component pages. Recipes now use only real classes, utilities with `--variables`, and `<z-icon>`. Breaking for Tailwind CSS users: the guide's `@theme` color names changed.
  - Breaking (Tailwind CSS only): the `@theme` colors are renamed to match the 0build tokens, e.g. `bg-background` → `bg-bg`, `text-muted-foreground` → `text-muted-f`. See the migration table below.
  - New `<z-input-number>`: stepper with min/max/step, hold-to-repeat, and spinbutton keys (inputs pack).
  - New `<z-input-file>`: headless file input with drag-and-drop, validation, previews, and plain form posts (inputs pack).
  - New `<z-calendar-range>` and `<z-input-date-range>` for picking a start and end date (date pack).
  - New `<z-scroll>`: native scrolling with a custom overlay scrollbar, consistent across OS and browsers (scroll pack).
  - Built-in skeletons for the new inputs and calendar, so pages don't shift while JS loads.
  - Recipes use only classes that exist, utilities with `--variables` (no CSS properties in `style`), and `<z-icon>` instead of hand-written SVG.
- [v0.8.15 — Standalone Kit & Tailwind CSS Guide](https://0build.dev/docs/releases/0.8.15.md) (2026-12-18): New `kit-standalone.css` for running the Kit alongside Tailwind CSS v4 or other utility libraries. Leftover `destructive` naming is gone.
  - New `kit-standalone.css`: Kit tokens and components without 0build's reset or utilities.
  - New Tailwind CSS guide.
  - Removed `.z-label-destructive`; use `.z-label-danger`.
- [v0.8.14 — Rich Text Editor Tokens & Missing Component Tokens](https://0build.dev/docs/releases/0.8.14.md) (2026-12-11): `z-rte` now honors a radius token and can be themed from `.z-rte`. Badge, nav, tag and the multi-part form fields gain the tokens apps previously had to patch with raw CSS, and one `--z-form-input-bg` now themes every field type.
  - `z-rte` reads `--z-rte-radius` (default `--z-form-input-radius`). It used to read an undefined `--z-radius`, so its corners were always square.
  - Every `--z-rte-*` token can now be set on `.z-rte`; no more reaching into `.ProseMirror`.
  - New tokens: `--z-badge-height`, `--z-badge-padding`, `--z-nav-item-gap`, `--z-nav-header-font-size` / `-font-weight` / `-color`, `--z-tag-border-width` / `-color` / `-color-o`.
  - `--z-input-tag-bg`, `--z-input-pin-bg`, `--z-kv-field-bg` and `--z-rte-bg` default to `--z-form-input-bg`, which now lives on `:root` so it cascades.
- [v0.8.12 — Key-Value Editor Redesign & Skeletons](https://0build.dev/docs/releases/0.8.12.md) (2026-12-05) *(breaking)*: `z-kv` drops the table markup for a CSS grid, moves the visibility toggle and a new Generate button inside the value field, and makes value generation opt-in via `data-generate`. Breaking for custom `cls` overrides and CSS that targeted the old table structure.
  - `z-kv` renders a `div` grid (`z-kv-table`) with ARIA table roles instead of `<table>`/`<tr>`/`<td>`. CSS targeting `.z-kv table`, `tr` or `td` no longer matches.
  - Generation is opt-in: add `data-generate` to an `<option>` to get a Generate button. `data-sensitive` alone no longer shows it.
  - The visibility toggle and Generate button now sit inside the value field; only the remove button stays in the actions column.
  - Default `cls` values changed for most parts; `add-row` and `add-cell` are removed, `field-actions` is new.
  - `z-kv`, `z-input-tag` and `z-rte` get built-in CSS skeletons sized from their markup; the manual-height wrapper recipes are removed.
  - `z-calendar` always renders 6 weeks and gets a built-in CSS skeleton.
- [v0.8.11 — UIkit 100% Optional & Built-in Dropdown Stacking](https://0build.dev/docs/releases/0.8.11.md) (2026-12-05): zUIkit is now 100% optional — every documented component runs on 0build's in-house engine. The `stl` z-index workaround on select and date dropdowns is built in and no longer needed.
  - UIkit is now 100% optional: every documented component runs on 0build's in-house engine. Legacy zUIkit side-by-side pages keep working by loading the opt-in `retired.css` add-on after `kit.css`.
  - The `stl="dropdown: z-index\: 1020"` workaround on `z-select` / `z-input-date` is unnecessary — dropdown stacking is built in. Agents can remove it from existing markup; leaving it in place is harmless.
