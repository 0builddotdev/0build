# Release Notes

> Token-efficient changelog index for 0build (latest: `v0.8.8`).

- [Full changelog (1)](https://next.0build.dev/docs/releases.md)
- [Releases JSON](https://next.0build.dev/registry/releases.json)

## Versions

- [v0.8.8 — Documentation Registry, 250 Component Recipes & External Templates](https://next.0build.dev/docs/releases/0.8.8.md) (2026-12-03): Introduces the full 48-component recipe registry, external template selection on HWC overlays, native action link support on zToast, and the deprecation of legacy CSS-only placeholders and spinners.
  - Added runnable 0.8 recipes across all 48 active components alongside guides and structured release notes JSON.
  - Added `template` selector support across `Hwc` components so overlays like `<z-drawer>` can reuse an external `<template>` element.
  - Added `href`, `target`, and `rel` support on `zToast` action and cancel buttons, plus toast height fixes.
  - Deprecated `.z-spinner`, `.z-placeholder`, and `.z-leader` as backwards-compatible only, removed from public registries and bundles.
