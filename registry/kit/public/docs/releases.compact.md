# Release Notes

> Token-efficient changelog index for 0build (latest: `v0.8.11`).

- [Full changelog (1)](https://next.0build.dev/docs/releases.md)
- [Releases JSON](https://next.0build.dev/registry/releases.json)

## Versions

- [v0.8.11 — UIkit 100% Optional & Built-in Dropdown Stacking](https://next.0build.dev/docs/releases/0.8.11.md) (2026-12-05): zUIkit is now 100% optional — every documented component runs on 0build's in-house engine. The `stl` z-index workaround on select and date dropdowns is built in and no longer needed.
  - UIkit is now 100% optional: every documented component runs on 0build's in-house engine. Legacy zUIkit side-by-side pages keep working by loading the opt-in `retired.css` add-on after `kit.css`.
  - The `stl="dropdown: z-index\: 1020"` workaround on `z-select` / `z-input-date` is unnecessary — dropdown stacking is built in. Agents can remove it from existing markup; leaving it in place is harmless.
