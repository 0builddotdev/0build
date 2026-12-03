# Release Notes

> Release notes and migration examples for 0build (latest: `v0.8.8`).

## v0.8.8 — Documentation Registry, 250 Component Recipes & External Templates

> Introduces the full 48-component recipe registry, external template selection on HWC overlays, native action link support on zToast, and the deprecation of legacy CSS-only placeholders and spinners.

- **Version:** `v0.8.8`
- **Date:** 2026-12-03

## Highlights

- Added runnable 0.8 recipes across all 48 active components alongside guides and structured release notes JSON.
- Added `template` selector support across `Hwc` components so overlays like `<z-drawer>` can reuse an external `<template>` element.
- Added `href`, `target`, and `rel` support on `zToast` action and cancel buttons, plus toast height fixes.
- Deprecated `.z-spinner`, `.z-placeholder`, and `.z-leader` as backwards-compatible only, removed from public registries and bundles.

## External `template` attribute on `<z-drawer>`

HWC components now accept a `template` attribute pointing to an external `<template>` or element selector instead of nesting `<template data-fn="template">` inside every overlay instance:

```html
<button class="z-button z-button-default" type="button" data-toggle="#release-sidebar">
  Open Sidebar Drawer
</button>

<z-drawer id="release-sidebar" placement="left" template="#release-sidebar-tpl"></z-drawer>

<template id="release-sidebar-tpl">
  <div class="z-modal-header">
    <h2 class="z-modal-title">Navigation</h2>
    <button class="z-drawer-close" type="button" data-close aria-label="Close">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </div>
  <div class="z-modal-body">
    <ul class="z-nav z-nav-default">
      <li class="z-active"><a href="#overview">Overview</a></li>
      <li><a href="#guides">Guides</a></li>
      <li><a href="#releases">Releases</a></li>
    </ul>
  </div>
</template>
```

## Toast action links

`zToast` action and cancel controls now render native `<a>` elements whenever `href` is set, with optional `target` and `rel` attributes:

```html
<button
  class="z-button z-button-primary"
  type="button"
  onclick="window.zToast.message('Release v0.8.8 published', { action: { label: 'Read changelog', href: '#changelog', target: '_self' } })"
>
  Notify with Action Link
</button>
```

## Deprecated utilities & CSS components

`.z-spinner`, `.z-placeholder`, and `.z-leader` remain available in `kit-components` stylesheets for backwards compatibility, but have been retired from new component docs and public registries.

| Deprecated | Replacement in 0.8.8 |
| --- | --- |
| `.z-spinner` / `data-z-spinner` | `.animate-spin` utility on `<z-icon>` or an inline `<svg>` |
| `.z-placeholder` | Bordered container utilities (`border-dashed`, padding, background tokens) |
| `.z-leader` | Flex layout with bordered/dotted spacer utilities (`flex-1`, `border-b`, `border-dotted`) |

```html
<!-- Before (deprecated) -->
<button class="z-button z-button-primary gap-x" style="--gap-x: 2" type="button">
  <span data-z-spinner></span>
  <span>Loading</span>
</button>

<!-- After (0.8.8) -->
<button class="z-button z-button-primary gap-x" style="--gap-x: 2" type="button">
  <svg
    class="size animate-spin"
    style="--size: 4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    aria-hidden="true"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
  <span>Loading</span>
</button>
```

> **Note:** Release notes ship both structured JSON (`/registry/releases.json`) for Astro rendering and compact/full LLM markdown (`/docs/releases.compact.md` and `/llms-releases.txt`).
