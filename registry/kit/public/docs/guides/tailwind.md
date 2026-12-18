# Tailwind CSS

> Use the Kit alongside Tailwind CSS v4.

If you'd like to use Tailwind CSS v4 alongside 0build, load [kit-standalone.css](https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.8.15/dist/css/kit-standalone.css) instead of `kit.css`. It contains the Kit only, so Tailwind provides the reset and utilities. Then configure your `@theme` directives manually like so:

```css
@import 'tailwindcss';
@import 'path/to/kit-standalone.css';

@theme {
  --color-background: var(--z-bg);
  --color-foreground: var(--z-bg-f);

  --color-card: var(--z-card);
  --color-card-foreground: var(--z-card-f);

  --color-popover: var(--z-drop);
  --color-popover-foreground: var(--z-drop-f);

  --color-primary: var(--z-primary);
  --color-primary-foreground: var(--z-primary-f);

  --color-secondary: color-mix(in srgb, var(--z-secondary) var(--z-secondary-o), transparent);
  --color-secondary-foreground: var(--z-secondary-f);

  --color-muted: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
  --color-muted-foreground: var(--z-muted-f);

  --color-accent: color-mix(in srgb, var(--z-accent) var(--z-accent-o), transparent);
  --color-accent-foreground: var(--z-accent-f);

  --color-danger: var(--z-danger);
  --color-danger-foreground: var(--z-danger-f);

  --color-info: var(--z-info);
  --color-info-foreground: var(--z-info-f);

  --color-success: var(--z-success);
  --color-success-foreground: var(--z-success-f);

  --color-warning: var(--z-warning);
  --color-warning-foreground: var(--z-warning-f);

  --color-border: color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);

  --color-input: color-mix(in srgb, var(--z-input) var(--z-input-o), transparent);

  --color-ring: var(--z-focus);
}
```

This will allow you to use utilities like `bg-primary`, `bg-muted`, and other custom utility classes within your project.

Load the JavaScript with regular `<script>` tags, either from jsDelivr or from your own copy of the assets. The tags are the same as in [Installation](/docs/installation).

> **Note:** Recipes in these docs are written with 0build utilities, not Tailwind CSS.
