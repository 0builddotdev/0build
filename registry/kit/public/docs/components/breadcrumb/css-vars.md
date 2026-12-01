# Breadcrumb — CSS Variables

> Part of the [Breadcrumb](https://next.0build.dev/docs/components/breadcrumb.md) reference.

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-breadcrumb-disabled-opacity` | `0.5` | `.z-breadcrumb > .z-disabled > *` | `opacity` | Opacity of crumbs inside a `z-disabled` item. |
| `--z-breadcrumb-divider` | `'/'` | `.z-breadcrumb > :nth-child(n + 2):not(.z-first-column)::before` | `content` | Divider character inserted before every crumb except the first. |
| `--z-breadcrumb-divider-margin-end` | `0.75rem` | `.z-breadcrumb > :nth-child(n + 2):not(.z-first-column)::before` | `margin-inline` | Space after the divider character. |
| `--z-breadcrumb-divider-margin-start` | `0.5rem` | `.z-breadcrumb > :nth-child(n + 2):not(.z-first-column)::before` | `margin-inline` | Space before the divider character. |
