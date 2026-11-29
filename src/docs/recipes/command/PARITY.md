# Parity Report — Command (`z-cmd`)

Step 1.6, per PLAN.md §9.1. Generated 2026-11-29.

## Legacy source availability

The legacy hand-written `command.md` page is **unavailable**: `../0build.dev` is a fresh Astro
scaffold (config files only, no documentation content). The five recipes were therefore authored
from the extracted facts (`registry/kit/extracted/command.json`) and the component source
(`src/js/hwc/components/cmd.ts`, `mixins/dialog.ts`, `mixins/base-select.ts`), not migrated prose.

## (a) Legacy-documented facts missing from the extracted JSON

Not enumerable — no legacy page exists to compare against. No legacy-only facts were assumed.

## (b) Extracted items not covered by recipe prose

These are covered by the generated API tables instead (recipes keep only teaching prose, per §9.1):

- Inherited DialogMixin attributes: `open`, `center`, `container`, `full`, `stack`, `inline`,
  `no-bg-close`, `no-esc-close`, `unmount`, `dialog-role`, `aria-label`, `aria-labelledby`
  (partially demonstrated in the dialogs guide and recipe 04).
- Hwc universals: `i18n` (recipe 05), `floating`, `force-prevent-rerender`, `cls`, `stl`
  (styling guide).
- Methods: `show`, `hide`, `toggle`, `destroy` (triggers guide snippet).
- Dialog lifecycle events: `before-show`, `before-hide`, `show`, `shown`, `hide`, `hidden`,
  `mount`, `destroy` (dialogs guide prose; recipe 01 covers `select` and `search`).
- Data hooks: `data-host-inner`, `data-reactive`, `data-part`, `data-index`, `data-key`
  (`data-toggle`/`data-open`/`data-close` are demonstrated in recipes and the triggers guide).
- The full parts, CSS classes, CSS variables, and ARIA inventories (API tables).

## Recipe coverage (PLAN §10 task 2: five recipes)

| Recipe | Section |
| --- | --- |
| `01-basic` | Basic usage + `z-cmd:select` / `z-cmd:search` events, `data-docs-only` demo output |
| `02-shortcut` | Global shortcut, `mod` mapping, editable-target guard |
| `03-icons` | Instance icon repository, `data-icon`, `icon` attribute |
| `04-compact` | `no-footer`, `prevent-close`, `unmount`, `data-open` |
| `05-i18n` | Per-instance translation of all eight built-in strings |

## Extractor gaps found while authoring (proposed, not applied)

1. **`optgroup@data-keywords` missing from the children contract.** `select.ts` reads
   `data-keywords` on optgroups and merges them into every child option's keywords, but the
   extractor only lists `label`, `disabled`, `data-key` for optgroup. The data-source guide
   therefore documents option-level keywords only. Fix: extractor + golden update.
2. **`data-source@hidden` not in the contract.** PLAN §4.8b marks `hidden` as required on the
   data source; the extractor does not capture it. The validator currently accepts it as a global
   HTML attribute. Fix: extractor convention or contract inference.
3. **`--z-cal-jumper-input-width` declared but unused** (calendar, carried over from Step 1.5):
   no rule consumes it. Source cleanup decision pending.

Per §9.1, every discrepancy is resolved by fixing the source, the extractor, or the docs —
never by silently copying legacy prose. Items 1–2 await a decision; no component source or CSS
was modified in this step.