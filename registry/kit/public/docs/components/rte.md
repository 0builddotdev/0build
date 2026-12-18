# Rich Text Editor (`<z-rte>`)

> TipTap-based rich text editor with a configurable grouped toolbar, word counter, and HTML value submission.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

Use `<z-rte>` for formatted HTML input in content editors, comments, and documentation tools.

```html
<!-- Basic editor -->
<z-rte name="content" placeholder="Start writing..."></z-rte>

<!-- With form integration -->
<form class="mt" style="--mt: 4">
  <z-rte name="description" placeholder="Enter description..."></z-rte>
  <button class="z-button z-button-primary mt" style="--mt: 4" type="submit">Save</button>
</form>
```

### CSS

RTE is headless by default. This means there is no built-in typography styling inside the content area, and developers are expected to style prose elements (headings, lists, blockquotes, paragraphs) according to their design system.

```html
.z-rte-body .ProseMirror strong {
  font-weight: 700;
}

.z-rte-body .ProseMirror u {
  --z-u-font-weight: 500;
  --z-u-underline-offset: 4px;

  font-weight: var(--z-u-font-weight);
  text-decoration-line: underline;
  text-underline-offset: var(--z-u-underline-offset);
}

.z-rte-body .ProseMirror ol {
  list-style-type: decimal;
}

.z-rte-body .ProseMirror ul {
  list-style-type: disc;
}

.z-rte-body .ProseMirror ol,
.z-rte-body .ProseMirror ul {
  --z-list-indent: 32px;

  padding-inline-start: var(--z-list-indent);
}

.z-rte .ProseMirror h1 {
  font-size: calc(var(--z-global-font-size) * 3.052);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

.z-rte .ProseMirror h2 {
  font-size: calc(var(--z-global-font-size) * 2.441);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.z-rte .ProseMirror h3 {
  font-size: calc(var(--z-global-font-size) * 1.953);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.z-rte .ProseMirror h4 {
  font-size: calc(var(--z-global-font-size) * 1.563);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.25;
}

.z-rte .ProseMirror h5 {
  font-size: calc(var(--z-global-font-size) * 1.25);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.3;
}

.z-rte .ProseMirror h6 {
  font-size: var(--z-global-font-size);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.4;
}
```

### Initial content

Set initial HTML content strictly using a `<template data-fn="value">` element inside the component.

```html
<z-rte name="article">
  <template data-fn="value">
    <h2>Welcome to the Editor</h2>
    <p>This is some <strong>initial content</strong> with formatting.</p>
    <ul>
      <li>Bulleted lists work</li>
      <li>So do <em>italic</em> and other formatting</li>
    </ul>
  </template>
</z-rte>
```

### Toolbar

Customize which formatting controls appear in the toolbar or set `toolbar="none"` to hide it.

### Grouped controls

Nested brackets in `toolbar` define the groups of buttons.

```html
<z-rte toolbar="[[bold, italic, underline], [list, list-ordered], [blockquote]]"></z-rte>
```

### Pipe-separated groups

Separate groups with `|`. This is shorthand for the bracket form.

```html
<z-rte toolbar="bold, italic | h1, h2 | list, list-ordered"></z-rte>
```

### JSON config

Set `toolbar` in a `<script data-fn="config">` block when the layout is generated or long.

```html
<z-rte>
  <script type="application/json" data-fn="config">
    {
      "toolbar": [
        ["bold", "italic"],
        ["h1", "h2", "blockquote"]
      ]
    }
  </script>
</z-rte>
```

### No toolbar

`toolbar="none"` hides the toolbar. Keyboard shortcuts still work.

```html
<z-rte toolbar="none" placeholder="Write a comment..."></z-rte>
```

### Form integration

When a `name` attribute is provided, the component automatically renders and syncs a hidden `<input type="hidden">` element for form submission.

```html
<form method="POST" action="/save">
  <z-rte name="blog_content" placeholder="Write your blog post..."></z-rte>
  <button type="submit">Publish</button>
</form>
```

```html
<form id="my-form" method="POST" action="/save">
  <button type="submit">Publish</button>
</form>

<z-rte name="blog_content" form="my-form" placeholder="Write your blog post..."></z-rte>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `toolbar` | `string` | `''` | — | Custom toolbar as grouped JSON arrays, e.g. `[["bold","italic"],["list"]]`. Items: bold, italic, underline, strikethrough, list, list-ordered, h1–h6, align-left/center/right/justify, blockquote (aliases like `strike` and `bullet-list` are accepted). |
| `readonly` | `boolean` | `false` | — | Makes the editor non-editable while keeping the toolbar visible. |

### Inherited from `InputMixin`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | `InputMixin` | Disables the control so it cannot be interacted with. |
| `form` | `string` | `''` | `InputMixin` | Associates the hidden form input with a form by id, even when the component sits outside that form. |
| `name` | `string` | `''` | `InputMixin` | Field name for the hidden form input; array values submit as `name[]`. |
| `placeholder` | `string` | `''` | `InputMixin` | Placeholder text for the control's empty state. |
| `required` | `boolean` | `false` | `InputMixin` | Marks the control as required. |
| `value` | `string` | `''` | `InputMixin` | Initial value of the control, synchronized with the hidden form input. |

### Inherited from `Hwc`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `i18n` | `string` | `''` | `Hwc` | Per-instance text overrides as `key: text` pairs, merged over the global `z-i18n` script and the built-in defaults. |
| `floating` | `string` | `''` | `Hwc` | Floating UI placement options (for example `offset` and `shiftPadding`) parsed as `key: value` pairs. |
| `force-prevent-rerender` | `boolean` | `false` | `Hwc` | Skips re-rendering after the first render; an existing `data-host-inner` child is adopted as the rendered DOM. |
| `template` | `string` | `''` | `Hwc` | Selector or id of an external element or `<template>` whose inner content is cloned in place of an inline `template[data-fn="template"]` child. |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `host-inner`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `body` | `z-rte-body` | ✓ | ✓ | Editor body wrapper (default `z-rte-body`). |
| `button` | `z-button z-button-default z-button-icon z-button-xsmall` | ✓ | ✓ | Toolbar button (default `z-button z-button-default z-button-icon z-button-xsmall`). |
| `editor` | — | ✓ | ✓ | The editable content region. |
| `footer` | `z-rte-footer` | ✓ | ✓ | Footer region with the word counter (default `z-rte-footer`). |
| `header` | `z-rte-header` | ✓ | ✓ | Header region above the toolbar. |
| `host-inner` | `z-rte` | ✓ | ✓ | Editor root (default `z-rte`); the default `cls`/`stl` target. |
| `toolbar` | `z-rte-toolbar` | ✓ | ✓ | The toolbar (default `z-rte-toolbar`). |
| `toolbar-group` | `z-rte-toolbar-group` | ✓ | ✓ | One toolbar button group (default `z-rte-toolbar-group`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-rte-bg` | `var(--z-form-input-bg)` | `.z-rte` | `background-color` | Background of the editor; defaults to `--z-form-input-bg`. |
| `--z-rte-editor-border-color` | `var(--z-input)` | `.z-rte` | — | Editable region border base color, mixed with transparency using `--z-rte-editor-border-color-o`. |
| `--z-rte-editor-border-color-o` | `var(--z-input-o)` | `.z-rte` | — | Editable region border opacity percentage used in the mix. |
| `--z-rte-editor-color` | `var(--z-bg-f)` | `.z-rte` | — | Editable region text base color, mixed with transparency using `--z-rte-editor-color-o`. |
| `--z-rte-editor-color-o` | `100%` | `.z-rte` | — | Editable region text opacity percentage used in the mix. |
| `--z-rte-focus-ring-color` | `var(--z-focus)` | `.z-rte` | — | Focus ring base color, mixed with transparency using `--z-rte-focus-ring-color-o`. |
| `--z-rte-focus-ring-color-o` | `100%` | `.z-rte` | — | Focus ring opacity percentage used in the mix. |
| `--z-rte-footer-border-color` | `var(--z-border)` | `.z-rte` | `border-color` | Footer border base color, mixed with transparency using `--z-rte-footer-border-color-o`. |
| `--z-rte-footer-border-color-o` | `var(--z-border-o)` | `.z-rte` | `border-color` | Footer border opacity percentage used in the mix. |
| `--z-rte-header-border-color` | `var(--z-border)` | `.z-rte` | `border-color` | Header border base color, mixed with transparency using `--z-rte-header-border-color-o`. |
| `--z-rte-header-border-color-o` | `var(--z-border-o)` | `.z-rte` | `border-color` | Header border opacity percentage used in the mix. |
| `--z-rte-radius` | `var(--z-form-input-radius)` | `.z-rte` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` | Corner radius of the editor; defaults to `--z-form-input-radius`. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `aria-editor` | `Rich text editor` | Accessible label of the editable region. |
| `aria-toolbar` | `Formatting options` | Accessible label of the toolbar. |
| `tooltip-align-center` | `Align Center` | Align center button tooltip. |
| `tooltip-align-justify` | `Align Justify` | Align justify button tooltip. |
| `tooltip-align-left` | `Align Left` | Align left button tooltip. |
| `tooltip-align-right` | `Align Right` | Align right button tooltip. |
| `tooltip-blockquote` | `Blockquote` | Blockquote button tooltip. |
| `tooltip-bold` | `Bold` | Bold button tooltip. |
| `tooltip-h1` | `Heading 1` | Heading 1 button tooltip. |
| `tooltip-h2` | `Heading 2` | Heading 2 button tooltip. |
| `tooltip-h3` | `Heading 3` | Heading 3 button tooltip. |
| `tooltip-h4` | `Heading 4` | Heading 4 button tooltip. |
| `tooltip-h5` | `Heading 5` | Heading 5 button tooltip. |
| `tooltip-h6` | `Heading 6` | Heading 6 button tooltip. |
| `tooltip-italic` | `Italic` | Italic button tooltip. |
| `tooltip-list` | `List` | Bullet list button tooltip. |
| `tooltip-list-ordered` | `Ordered List` | Ordered list button tooltip. |
| `tooltip-strikethrough` | `Strikethrough` | Strikethrough button tooltip. |
| `tooltip-underline` | `Underline` | Underline button tooltip. |
| `word-counter-plural` | `words` | Word counter plural unit. |
| `word-counter-singular` | `word` | Word counter singular unit. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-rte:input` | — | `{ value: string \| string[] }` | Fires when the content changes; `detail.value` carries the HTML string. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-disabled` | — | `descendant` | `marker` | Set while the control is disabled. |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-part` | `body` | `descendant` | `marker` | Marks the editor body in adopted server-rendered DOM (`data-part="body"`). |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |
| `data-readonly` | — | `descendant` | `marker` | Set while the editor is read-only. |
| `data-tooltip` | — | `descendant` | `marker` | Tooltip text on toolbar buttons (consumed by the tooltip singleton). |

## Child Content

- `<script data-fn="config">` — JSON configuration script parsed by the base class (i18n, cls, stl, floating).

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `config` | Marks the script as configuration (value: `config`). |
  | `data-reactive` | — | `boolean` | Re-parses the configuration when the script mutates. |

- `<select data-fn="data-source">` — Hidden select parsed into grouped option data by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `data-source` | Marks the select as the data source (value: `data-source`). |
  | `data-reactive` | — | `boolean` | Re-parses the options when the select mutates. |

  - `<optgroup>` — Groups options under a label.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `label` | ✓ | `string` | Group header text; also the default group key. |
    | `disabled` | — | `boolean` | Disables every option in the group. |
    | `data-key` | — | `string` | Overrides the group key used in the parsed data. |
    | `data-keywords` | — | `comma-separated string` | Comma-separated keywords stored with the group's data. |

    - `<option>` — One option entry within the group.

      | Attribute | Required | Type | Description |
      | --- | --- | --- | --- |
      | `value` | — | `string` | Value carried by this option in the parsed data. |
      | `disabled` | — | `boolean` | Makes the option non-selectable. |
      | `selected` | — | `boolean` | Marks the option as initially selected. |
      | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated; searched alongside the label and value. |

  - `<option>` — One ungrouped option entry.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `value` | — | `string` | Value carried by this option in the parsed data. |
    | `disabled` | — | `boolean` | Makes the option non-selectable. |
    | `selected` | — | `boolean` | Marks the option as initially selected. |
    | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated. |

- `<template data-fn="icons">` — Instance-level icon repository.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `icons` | Marks the template as an icon source (value: `icons`). |
  | `data-reactive` | — | `boolean` | Re-parses the icons when the template mutates. |

  - `<*>` — One icon element.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `data-key` | ✓ | `string` | Icon key referenced by `$icons`. |

- `<template data-fn="template">` — Deferred content template mounted by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `template` | Marks the template for deferred mounting (value: `template`). |
  | `data-reactive` | — | `boolean` | Re-parses the template when it mutates. |

- `<template data-fn="value">` — Initial HTML content template (`<template data-fn="value">`).

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `value` | Marks the template as the initial value (value: `value`). |
  | `data-reactive` | — | `boolean` | Re-reads the initial content when the template mutates. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-rte` | `root` | `z-rte` | Editor root; carries all `--z-rte-*` tokens. |
| `.z-rte-body` | `state` | `.z-rte` | Wrapper around the editable region. |
| `.z-rte-footer` | `state` | `.z-rte` | Footer with the word counter. |
| `.z-rte-header` | `state` | `.z-rte` | Header region holding the toolbar. |
| `.z-rte-toolbar` | `state` | `.z-rte` | Toolbar row. |
| `.z-rte-toolbar-group` | `state` | `.z-rte` | One group of toolbar buttons. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Mod+B` / `Mod+I` / `Mod+U` | TipTap shortcuts for bold/italic/underline inside the editor. | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `body` | — | Editor body; no static ARIA attributes. |
| `button` | `aria-label="${label}"`, `aria-pressed="${isActive ? 'true' : 'false'}"` | Toolbar button labeled by its tooltip text, `aria-pressed` reflects the active mark/node. |
| `footer` | `aria-atomic="true"`, `aria-live="polite"` | Word counter: `aria-live` with `aria-atomic` for polite updates. |
| `header` | — | Header region; no ARIA attributes. |
| `host-inner` | — | Editor root; no static ARIA attributes. |
| `toolbar` | `aria-label="${this.getI18nText('aria-toolbar', this.defaultI18n)}"`, `role="toolbar"` | Toolbar: `role="toolbar"` labeled by `aria-toolbar`. |
| `toolbar-group` | `role="group"` | Button group: `role="group"`. |

> Toolbar buttons expose their state with `aria-pressed`; the word counter updates politely.

> The HTML value submits through the hidden form input.

## Notes

- TipTap is an optional dependency loaded by the editor pack. Load `rte.css` alongside it; theme with the `--z-rte-*` tokens on `.z-rte`.
- Toolbar buttons carry `data-tooltip`, so the shared tooltip singleton shows their labels on hover/focus.
- Built-in CSS skeleton reserves layout space automatically before JS upgrades (`skeleton.css`). It reserves the toolbar (wrapping like the default toolbar at narrow widths; one row for a custom `toolbar`, none for `toolbar="none"`), a one-line editor and the footer. Initial content lives in an inert `<template>`, so longer content still grows the editor on mount; reserve extra height on a wrapper if that matters.

## Guides

- [Introduction](https://0build.dev/docs/guides/introduction.md)
- [Theming](https://0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://0build.dev/docs/guides/styling.md)
- [Translating Components](https://0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://0build.dev/docs/guides/dialogs.md)
- [Utilities](https://0build.dev/docs/guides/utilities.md)
- [Runtime](https://0build.dev/docs/guides/runtime.md)
- [Gradients](https://0build.dev/docs/guides/gradients.md)
- [Tailwind CSS](https://0build.dev/docs/guides/tailwind.md)

## Related

- [Tag Input](https://0build.dev/docs/components/input-tag.md)
