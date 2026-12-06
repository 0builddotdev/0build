# Release Notes

> Token-efficient changelog index for 0build (latest: `v0.8.12`).

- [Full changelog (2)](https://next.0build.dev/docs/releases.md)
- [Releases JSON](https://next.0build.dev/registry/releases.json)

## Versions

- [v0.8.12 — Key-Value Editor Redesign & Skeletons](https://next.0build.dev/docs/releases/0.8.12.md) (2026-12-05) *(breaking)*: `z-kv` drops the table markup for a CSS grid, moves the visibility toggle and a new Generate button inside the value field, and makes value generation opt-in via `data-generate`. Breaking for custom `cls` overrides and CSS that targeted the old table structure.
  - `z-kv` renders a `div` grid (`z-kv-table`) with ARIA table roles instead of `<table>`/`<tr>`/`<td>`. CSS targeting `.z-kv table`, `tr` or `td` no longer matches.
  - Generation is opt-in: add `data-generate` to an `<option>` to get a Generate button. `data-sensitive` alone no longer shows it.
  - The visibility toggle and Generate button now sit inside the value field; only the remove button stays in the actions column.
  - Default `cls` values changed for most parts; `add-row` and `add-cell` are removed, `field-actions` is new.
  - `z-kv`, `z-input-tag` and `z-rte` get built-in CSS skeletons sized from their markup; the manual-height wrapper recipes are removed.
  - `z-calendar` always renders 6 weeks and gets a built-in CSS skeleton.
- [v0.8.11 — UIkit 100% Optional & Built-in Dropdown Stacking](https://next.0build.dev/docs/releases/0.8.11.md) (2026-12-05): zUIkit is now 100% optional — every documented component runs on 0build's in-house engine. The `stl` z-index workaround on select and date dropdowns is built in and no longer needed.
  - UIkit is now 100% optional: every documented component runs on 0build's in-house engine. Legacy zUIkit side-by-side pages keep working by loading the opt-in `retired.css` add-on after `kit.css`.
  - The `stl="dropdown: z-index\: 1020"` workaround on `z-select` / `z-input-date` is unnecessary — dropdown stacking is built in. Agents can remove it from existing markup; leaving it in place is harmless.
