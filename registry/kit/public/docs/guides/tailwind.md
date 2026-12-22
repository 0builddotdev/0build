# Tailwind CSS

> Use the Kit alongside Tailwind CSS v4.

If you'd like to use Tailwind CSS v4 alongside 0build, load [kit-standalone.css](https://cdn.jsdelivr.net/gh/0builddotdev/0build@0.9.4/dist/css/kit-standalone.css) instead of `kit.css`. It contains the Kit only, so Tailwind provides the reset and utilities. Then configure your `@theme` directives manually like so:

```css
@import 'tailwindcss';
@import 'path/to/kit-standalone.css';

/* Each color is the 0build token without the --z- prefix: --z-drop → drop, --z-drop-f → drop-f. */
@theme {
  --color-bg: var(--z-bg);
  --color-bg-f: var(--z-bg-f);

  --color-card: var(--z-card);
  --color-card-f: var(--z-card-f);

  --color-drop: var(--z-drop);
  --color-drop-f: var(--z-drop-f);

  --color-primary: var(--z-primary);
  --color-primary-f: var(--z-primary-f);

  --color-secondary: color-mix(in srgb, var(--z-secondary) var(--z-secondary-o), transparent);
  --color-secondary-f: var(--z-secondary-f);

  --color-muted: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
  --color-muted-f: var(--z-muted-f);

  --color-accent: color-mix(in srgb, var(--z-accent) var(--z-accent-o), transparent);
  --color-accent-f: var(--z-accent-f);

  --color-danger: var(--z-danger);
  --color-danger-f: var(--z-danger-f);

  --color-info: var(--z-info);
  --color-info-f: var(--z-info-f);

  --color-success: var(--z-success);
  --color-success-f: var(--z-success-f);

  --color-warning: var(--z-warning);
  --color-warning-f: var(--z-warning-f);

  --color-border: color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);

  --color-input: color-mix(in srgb, var(--z-input) var(--z-input-o), transparent);

  --color-focus: var(--z-focus);

  --color-chart-1: var(--z-chart-1);
  --color-chart-2: var(--z-chart-2);
  --color-chart-3: var(--z-chart-3);
  --color-chart-4: var(--z-chart-4);
  --color-chart-5: var(--z-chart-5);
}
```

Each Tailwind color is named after its 0build token without the `--z-` prefix, so the classes read the same as the Kit: `bg-bg text-bg-f` for the page, `bg-drop text-drop-f` for dropdowns, `bg-primary text-primary-f`, `bg-muted text-muted-f`, `border-border`, and `ring-focus`. The `-f` suffix is the foreground (text) color that pairs with each background. Tokens that come with an `-o` opacity (`secondary`, `muted`, `accent`, `border`, `input`) are mixed into the color here, the same way the Kit uses them.

Load the JavaScript with regular `<script>` tags, either from jsDelivr or from your own copy of the assets. The tags are the same as in [Installation](/docs/installation).

> **Note:** Recipes in these docs are written with 0build utilities, not Tailwind CSS.
