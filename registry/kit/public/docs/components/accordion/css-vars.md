# Accordion — CSS Variables

> Part of the [Accordion](https://next.0build.dev/docs/components/accordion.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-accordion-border` | `var(--z-border)` | `.z-accordion` | `border-color` | Border color of the accordion items. |
| `--z-accordion-border-o` | `var(--z-border-o)` | `.z-accordion` | `border-color` | Opacity applied to the item border color. |
| `--z-accordion-border-style` | `solid` | `.z-accordion > li, .z-accordion > div` | `border-style` | Border style of each item. |
| `--z-accordion-border-w` | `0 0 1px 0` | `.z-accordion > li, .z-accordion > div` | `border-width` | Border widths per side of each item; the default draws only a bottom hairline. |
| `--z-accordion-transition` | `150ms cubic-bezier(0.16, 1, 0.3, 1)` | `.z-accordion` | `transition` | Transition timing used for the accordion's animated state changes. |
| `--z-disabled-opacity` | `0.5` | `.z-accordion > .z-disabled > .z-accordion-title, .z-accordion-title.z-disabled, .z-accordion-title:disabled` | `opacity` | Opacity of disabled triggers. |
