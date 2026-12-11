# Introduction

> What 0build is, how the kit and utility layers fit together, and the cascade conventions for customizing components.

0build is a full-fledged, opinionated, and highly customizable frontend design system. Born from real-world necessity, it builds on top of foundational web standards—no overengineering, no hype, and no reinventing the wheel. Approaches that worked a decade ago and will still work a decade from now.

## Kit

0build ships a cohesive UI kit alongside its styling primitives:

- **CSS components:** Semantic `.z-*` components (cards, buttons, badges, alerts, tables, forms, and navigation) styled through `--z-*` custom properties.
- **Interactive Web Components:** Modular `<z-*>` elements delivered via `core`, `essentials`, and opt-in packs with zero required build step.
- **Value-driven utilities and `zRuntime`:** Compact CSS utilities backed by custom properties plus an optional client-side runtime for shorthands and interactive states.

## Utilities

Plain CSS and semantic classes come first (for example, `.z-card` or `.z-button-primary`). Write them in a stylesheet the normal way.

Utilities are here as an escape hatch and helper—useful for a one-off spacing tweak or a fast prototype—not as the default way to build every page. They are included because modern frontend workflows rely on utility helpers when moving quickly.

AI-assisted coding has made writing and maintaining stylesheets dramatically faster than it was a decade ago. Use vanilla CSS on top of the existing design API so the framework works for you instead of getting in your way.

> **Tip:** **The Golden Rule:** Reach for plain CSS when a named class is the clearer choice. Reach for utilities when speed or a genuinely one-off case matters more than pristine clarity.

### Let utilities win

0build orders the cascade with explicit CSS layers:

```css
@layer theme, base, components, styles, utilities;
```

Component and named classes belong in the lower `@layer components` layer. Keep them intentionally weak so they can be overridden naturally by value-driven styles (`@layer styles`) and utility classes (`@layer utilities`).

Putting components or named classes in a higher layer—or outside `@layer` altogether—makes them hard to override and leads to selector escalation, `!important`, and unnecessary workarounds. Keep them lower in the hierarchy and let the cascade work for you:

```css
@layer components {
  .checkout-summary {
    padding: 1rem;
  }
}
```

```html
<!-- sm:p and display-flex classes are provided for you. -->
<aside class="checkout-summary sm:p display-flex" style="--sm-p: 4">...</aside>
```

The same rule applies when extending built-in components. Place your custom variants inside `@layer components` and override the component's `--z-*` custom properties. As a convention, you can reserve `z-*` (`.z-*`, `--z-*`) for the framework and prefix app-level classes and tokens with `ui-*` (`.ui-*`, `--ui-*`)—or use any naming prefix your project prefers:

```css
@layer components {
  .ui-badge-brand {
    --z-badge-bg: var(--ui-brand);
    --z-badge-color: var(--ui-brand-f);
  }
}
```

```html
<div class="z-badge ui-badge-brand">New</div>

<!-- Utilities still win when you need a one-off tweak -->
<div class="z-badge ui-badge-brand px" style="--px: 3">Beta</div>
```

Always target the component element, either with a variant class on it or with a scoped selector such as `.ui-page .z-badge { … }`. Component tokens are declared on the component's own selector, so setting `--z-badge-bg` on `.ui-page` alone has no effect. A variant class has the same layer and specificity as the component, so load your stylesheet after `kit.css`.

Use unlayered styles—the highest level of the cascade—only as a last resort when customizing third-party libraries whose CSS you do not control, such as ApexCharts.
