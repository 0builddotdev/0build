# Release Notes

> Release notes and migration examples for 0build (latest: `v0.8.11`).

## v0.8.11 — UIkit 100% Optional & Built-in Dropdown Stacking

> zUIkit is now 100% optional — every documented component runs on 0build's in-house engine. The `stl` z-index workaround on select and date dropdowns is built in and no longer needed.

- **Version:** `v0.8.11`
- **Date:** 2026-12-05

## Highlights

- UIkit is now 100% optional: every documented component runs on 0build's in-house engine. Legacy zUIkit side-by-side pages keep working by loading the opt-in `retired.css` add-on after `kit.css`.
- The `stl="dropdown: z-index\: 1020"` workaround on `z-select` / `z-input-date` is unnecessary — dropdown stacking is built in. Agents can remove it from existing markup; leaving it in place is harmless.

## UIkit is 100% optional

Every documented component runs on 0build's in-house engine — no UIkit script required. Existing UIkit side-by-side pages can keep the engine by loading the opt-in `retired.css` add-on after `kit.css`; retired dependencies are no longer documented.

### Tutorial: loading the retired UIkit files

The retired engine and stylesheet remain available on the CDN for legacy UIkit-based pages. Both are opt-in: load `retired.min.css` **after** `kit.min.css`, and `uikit.min.js` only if the page still uses the UIkit engine. New projects need neither — use the in-house bundles. This release note is the only place UIkit is mentioned in the docs.

```html
<!-- 0build kit styles (required) -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.11/dist/css/kit.min.css"
/>

<!-- Retired UIkit-era styles (optional — load AFTER kit.min.css) -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.11/dist/css/retired.min.css"
/>

<!-- Retired UIkit behavior engine (optional — legacy pages only) -->
<script src="https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.11/dist/js/uikit.min.js"></script>
```

## Dropdown `z-index` workaround is obsolete

`z-select` and `z-input-date` dropdowns now stack at `1020` by default (themeable via `--z-drop-z-index`). The `stl="dropdown: z-index\: 1020"` attribute is redundant — agents and users can remove it from existing markup. Keeping it changes nothing: the inline value equals the new default.
