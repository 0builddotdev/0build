# Theming

> Semantic color tokens, dark mode, custom palettes, proportional scaling multipliers, global theme utilities, and z-lsh integration.

0build uses a simple background and foreground color convention. Each semantic surface pairs a base token with a contrasting `-f` foreground token (and `-o` opacity percentage where applicable):

```html
<div class="bg color" style="--bg: var(--z-primary); --color: var(--z-primary-f)"></div>
```

## List of variables

The following light-mode tokens are defined in `@layer theme` on `:root` and `:host`. Dark-mode overrides apply automatically under `.dark` (with sidebar overrides scoped under `.aside` and `.dark .aside`):

```css
@layer theme {
  :root {
    /* Background */
    --z-bg: #fff;
    --z-bg-f: oklch(21% 0.006 285.885);

    /* Card */
    --z-card: #fff;
    --z-card-f: oklch(21% 0.006 285.885);

    /* Popover/Dropdown */
    --z-drop: #fff;
    --z-drop-f: oklch(21% 0.006 285.885);

    /* Primary */
    --z-primary: oklch(27.4% 0.006 286.033);
    --z-primary-f: oklch(98.5% 0 0);

    /* Secondary */
    --z-secondary: #000;
    --z-secondary-o: 4%;
    --z-secondary-f: oklch(21% 0.006 285.885);

    /* Muted */
    --z-muted: #000;
    --z-muted-o: 4%;
    --z-muted-f: oklch(44.2% 0.017 285.786);

    /* Accent */
    --z-accent: #000;
    --z-accent-o: 4%;
    --z-accent-f: oklch(21% 0.006 285.885);

    /* Destructive/Danger */
    --z-danger: oklch(63.7% 0.237 25.331);
    --z-danger-f: oklch(50.5% 0.213 27.518);

    /* Info */
    --z-info: oklch(62.3% 0.214 259.815);
    --z-info-f: oklch(48.8% 0.243 264.376);

    /* Success */
    --z-success: oklch(69.6% 0.17 162.48);
    --z-success-f: oklch(50.8% 0.118 165.612);

    /* Warning */
    --z-warning: oklch(76.9% 0.188 70.08);
    --z-warning-f: oklch(55.5% 0.163 48.998);

    /* Border & Input */
    --z-border: #000;
    --z-border-o: 10%;
    --z-input: #000;
    --z-input-o: 10%;

    /* Focus Ring */
    --z-focus: oklch(70.5% 0.015 286.067);

    /* Charts */
    --z-chart-1: oklch(64.6% 0.222 41.116);
    --z-chart-2: oklch(60% 0.118 184.704);
    --z-chart-3: oklch(30.2% 0.056 229.695);
    --z-chart-4: oklch(82.8% 0.189 84.429);
    --z-chart-5: oklch(76.9% 0.188 70.08);
  }
}
```

## Adding new colors

To add app-level colors, define your custom tokens in `@layer theme` for light and dark modes (for example using the `ui-*` prefix, or any naming convention you prefer):

```css
@layer theme {
  :root {
    --ui-brand: oklch(54.6% 0.245 262.881);
    --ui-brand-f: oklch(98.5% 0 0);
  }

  .dark {
    --ui-brand: oklch(62.3% 0.214 259.815);
    --ui-brand-f: oklch(98.5% 0 0);
  }
}
```

You can then reference them with utility classes or inside your own `@layer components` styles:

```html
<div class="bg color" style="--bg: var(--ui-brand); --color: var(--ui-brand-f)"></div>
```

## Custom palette

To create a custom theme palette, pick colors for `--z-primary`, `--z-primary-f` (contrasting foreground), and `--z-focus` (focus ring) for both light and dark modes. You can override any of the other `--z-*` tokens in the same block if needed:

```css
@layer theme {
  .z-theme-emerald {
    --z-primary: oklch(59.6% 0.145 163.225);
    --z-primary-f: oklch(98.5% 0 0);
    --z-focus: oklch(69.6% 0.17 162.48);
  }

  .dark.z-theme-emerald {
    --z-primary: oklch(69.6% 0.17 162.48);
    --z-primary-f: oklch(14.1% 0.005 285.823);
    --z-focus: oklch(59.6% 0.145 163.225);
  }
}
```

## Setting the default palette

To apply your palette before first paint and avoid a flash of the default theme, update the inline bootstrap script in your `<head>`:

```html
<script>
  const htmlElement = document.documentElement;

  const __Z_THEME__ = JSON.parse(
    localStorage.getItem('__Z_THEME__') || '{}',
  );

  if (
    __Z_THEME__.mode === 'dark' ||
    (!__Z_THEME__.mode &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    htmlElement.classList.add('dark');
  } else {
    htmlElement.classList.remove('dark');
  }

  htmlElement.classList.add(__Z_THEME__.theme || 'z-theme-emerald');
  htmlElement.classList.add(__Z_THEME__.layout || 'z-layout-small');
</script>
```

## Controls

Beyond colors, the design API exposes structural tokens to keep sizing consistent across components. Instead of hardcoding static pixel values, components calculate dimensions relative to `--z-global-font-size` and shared multipliers—for example, a button's height multiplies `--z-global-font-size` by `--z-interactive-height-multiplier`.

In text-heavy interfaces (such as reading apps or documentation), letting users adjust `--z-global-font-size` scales the interface proportionally without the layout breakage caused by browser zoom:

- **Buttons scale cleanly:** Interactive elements grow proportionally without cramped labels.
- **Spacing stays balanced:** Block and inline padding adjust automatically from their multipliers.
- **Layouts stay intact:** Components remain aligned without triggering unexpected horizontal overflow.

### Radii

| Variable | Default Value | Role |
| --- | --- | --- |
| `--z-global-radius` | `0.375rem` | Primary global border radius for standard components. |
| `--z-global-radius-small` | `0.125rem` | Tighter radius for inner, smaller, or compact elements. |

### Shadows

| Variable | Default Value | Role |
| --- | --- | --- |
| `--z-global-shadow` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` | Default layered shadow for standard elevation. |
| `--z-global-shadow-small` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Subtler shadow intended for flatter elevations. |

### Interactives

| Variable | Default Value | Role |
| --- | --- | --- |
| `--z-interactive-height-multiplier` | `2.5` | Scales the overall height of interactive elements. |
| `--z-interactive-padding-block-multiplier` | `0.5` | Scales top and bottom padding. |
| `--z-interactive-padding-inline-multiplier` | `1` | Scales left and right padding. |

Multipliers keep interactive components in sync when a few root tokens change, though you are free to leave them as they are or override component tokens directly.

## Theme utilities

0build includes component-layer helper classes that map directly to the global tokens.

### Layout & Typography

Apply a layout class to `<html>` to adjust the base font size and line height across the page:

| Class | CSS Variables Adjusted | Effect |
| --- | --- | --- |
| `.z-layout-small` | `--z-global-font-size`, `--z-global-line-height`, `--z-global-font-size-small`, `--z-global-line-height-small` | Scales the layout down to a compact size (`0.875rem` base, `0.75rem` small). |
| `.z-layout-medium` | `--z-global-font-size`, `--z-global-line-height`, `--z-global-font-size-small`, `--z-global-line-height-small` | Scales the layout up for a more spacious UI (`1.125rem` base, `1rem` small). |

The text size helpers follow a 1.25 modular scale anchored to `--z-global-font-size`, so they rescale with the active layout class. `.z-text-small` and `.z-text-base` read the global tokens directly; the rest multiply or divide them:

| Class | Font size | Line height |
| --- | --- | --- |
| `.z-text-2xsmall` | `--z-global-font-size / 1.563` | `--z-global-line-height / 1.563` |
| `.z-text-xsmall` | `--z-global-font-size / 1.25` | `--z-global-line-height / 1.25` |
| `.z-text-small` | `--z-global-font-size-small` | `--z-global-line-height-small` |
| `.z-text-base` | `--z-global-font-size` | `--z-global-line-height` |
| `.z-text-medium` | `--z-global-font-size × 1.25` | `--z-global-line-height × 1.167` |
| `.z-text-large` | `--z-global-font-size × 1.563` | `--z-global-line-height × 1.2` |
| `.z-text-xlarge` | `--z-global-font-size × 1.953` | `--z-global-line-height × 1.067` |
| `.z-text-2xlarge` | `--z-global-font-size × 2.441` | `--z-global-line-height` |
| `.z-text-3xlarge` | `--z-global-font-size × 3.052` | `--z-global-line-height × 0.933` |

### Border Radius

| Class | Maps To | Effect |
| --- | --- | --- |
| `.z-rounded` | `--z-global-radius` | Applies the standard global corner radius. |
| `.z-rounded-small` | `--z-global-radius-small` | Applies the tighter corner radius. |

### Box Shadows

| Class | Maps To | Effect |
| --- | --- | --- |
| `.z-shadow` | `--z-global-shadow` | Applies the standard layered shadow for primary elevation. |
| `.z-shadow-small` | `--z-global-shadow-small` | Applies a subtle shadow for flatter elements. |

## Theme Toggle (z-lsh) Integration

Use the Theme Toggle (`<z-lsh>`) component to wire light/dark mode switchers, custom theme palettes, layout density toggles, and font or corner presets directly to `localStorage` under `__Z_THEME__`. Each non-`mode` group updates the matching two-segment class prefix on `<html>` (such as `z-theme-*` or `z-layout-*`) and syncs across all toggle instances on the page.
