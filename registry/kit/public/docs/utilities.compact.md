# Utilities (Compact)

> Token-efficient index of 0build CSS utilities. Each category links to its focused shard; structured JSON is available for tooling and UI rendering.

- Full reference: [utilities.md](https://next.0build.dev/docs/utilities.md)
- Structured JSON: [utilities.json](https://next.0build.dev/registry/utilities.json)
- Guide: [Utilities Guide](https://next.0build.dev/docs/guides/utilities.md)

## Syntax quick reference

| Pattern | Example | Meaning |
| --- | --- | --- |
| `class` + `--var` | `class="m" style="--m: 4"` | Scaled by `var(--spacing)` |
| `[class]` + `--var` | `class="[m]" style="--m: 4px"` | Raw CSS value without spacing scale |
| `class=val` | `class="p=4 bg=pink-500"` | Runtime inline-var shorthand |
| `dark:` | `class="dark:bg" style="--dark-bg: #111"` | Scoped to `.dark` ancestor |
| `/o` | `class="bg/o" style="--bg: red; --bg-o: 50%"` | `color-mix` opacity modifier |
| `bp:class` | `class="md:m" style="--md-m: 8"` | Breakpoint prefix (`sm`, `md`, `lg`, `xl`, `2xl`) |
| `[prop]={val}` | `class="[writing-mode]={vertical-lr}"` | Arbitrary CSS property via runtime |

## Categories

| Category | Groups | Rules | Summary | Shard |
| --- | --- | --- | --- | --- |
| Layout | 23 | 158 | Display, positioning, insets, overflow, columns, object fit, visibility, and z-index. | [layout.md](https://next.0build.dev/docs/utilities/layout.md) |
| Flex & Grid | 24 | 162 | Flexbox direction, wrapping, grow/shrink, grid tracks, gaps, alignment, and ordering. | [flex-grid.md](https://next.0build.dev/docs/utilities/flex-grid.md) |
| Spacing | 3 | 51 | Scaled and raw margin, padding, and child spacing utilities. | [spacing.md](https://next.0build.dev/docs/utilities/spacing.md) |
| Sizing | 7 | 139 | Width, height, square size, and min/max dimension utilities. | [sizing.md](https://next.0build.dev/docs/utilities/sizing.md) |
| Typography | 31 | 150 | Font family, size, weight, text color, decoration, alignment, wrapping, and list styles. | [typography.md](https://next.0build.dev/docs/utilities/typography.md) |
| Backgrounds | 11 | 79 | Background colors, opacity mixes, gradients, images, attachment, clip, origin, position, repeat, and size. | [backgrounds.md](https://next.0build.dev/docs/utilities/backgrounds.md) |
| Borders | 11 | 234 | Border radius, width, color, style, dividers, and outline utilities. | [borders.md](https://next.0build.dev/docs/utilities/borders.md) |
| Effects | 18 | 84 | Box shadows, rings, inset rings, opacity, blend modes, and CSS masks. | [effects.md](https://next.0build.dev/docs/utilities/effects.md) |
| Filters | 19 | 37 | Element filters and backdrop filters (blur, brightness, contrast, grayscale, hue-rotate, invert, saturate, sepia). | [filters.md](https://next.0build.dev/docs/utilities/filters.md) |
| Tables | 4 | 12 | Table border collapse, border spacing, caption placement, and layout algorithm. | [tables.md](https://next.0build.dev/docs/utilities/tables.md) |
| Transitions & Animation | 6 | 24 | CSS animations and transition property, duration, delay, timing function, and behavior. | [transitions-animation.md](https://next.0build.dev/docs/utilities/transitions-animation.md) |
| Transforms | 10 | 40 | 2D/3D transforms: translate, rotate, scale, skew, perspective, transform origin, and backface visibility. | [transforms.md](https://next.0build.dev/docs/utilities/transforms.md) |
| Interactivity | 19 | 130 | Accent/caret colors, appearance, color scheme, cursor, pointer events, resize, scroll snap, touch action, and will-change. | [interactivity.md](https://next.0build.dev/docs/utilities/interactivity.md) |
| SVG | 5 | 9 | SVG fill, fill opacity, stroke, stroke opacity, and stroke width utilities. | [svg.md](https://next.0build.dev/docs/utilities/svg.md) |
| Accessibility | 1 | 2 | Forced-colors media adjustment utilities. | [accessibility.md](https://next.0build.dev/docs/utilities/accessibility.md) |
