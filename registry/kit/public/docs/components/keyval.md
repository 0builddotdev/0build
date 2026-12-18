# Key-Value Editor (`<z-kv>`)

> Editable key/value grid with add/remove rows, value masking, opt-in random value generation, and row limits.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `Hwc`, `Base`

## Examples

### Usage

Use `<z-kv>` for structured key-value pair inputs such as configuration panels and metadata editors.

```html
<!-- Basic key-value editor (starts with 1 empty row by default) -->
<z-kv></z-kv>

<!-- With form integration and pre-populated rows -->
<form class="mt" style="--mt: 4" method="POST" action="/save-settings">
  <z-kv aria-label="Environment Variables">
    <select data-fn="data-source" hidden>
      <option data-key="APP_ENV" value="production"></option>
      <option data-key="API_SECRET" value="" data-sensitive data-generate></option>
      <option
        data-key="WEBHOOK_PAYLOAD"
        value='{"event": "user.created"}'
        data-textarea
        data-rows="4"
      ></option>
      <option
        data-key="SSH_PRIVATE_KEY"
        value=""
        data-textarea
        data-rows="4"
        data-sensitive
        data-generate
      ></option>
    </select>
  </z-kv>

  <div class="mt" style="--mt: 4">
    <button class="z-button z-button-primary" type="submit">Save</button>
  </div>
</form>
```

### Data source

Initial rows and fine-grained per-row behaviors are configured using a hidden `<select data-fn="data-source">` element inside `<z-kv>`. Each `<option>` represents a single row in the table.

### Key and value

Put the key in `data-key` and the value in `value`.

```html
<z-kv>
  <select data-fn="data-source" hidden>
    <option data-key="SITE_NAME" value="Acme Corp"></option>
    <option data-key="SUPPORT_EMAIL" value="help@acme.com"></option>
  </select>
</z-kv>
```

### Key as option text

Without `data-key`, the option text becomes the key when it differs from `value`.

```html
<z-kv>
  <select data-fn="data-source" hidden>
    <option value="Acme Corp">SITE_NAME</option>
  </select>
</z-kv>
```

### Reactive data source

Add `data-reactive` to the `<select>` to pick up options that are added or changed later.

```html
<z-kv>
  <select data-fn="data-source" data-reactive hidden>
    <option data-key="FEATURE_FLAG" value="true"></option>
  </select>
</z-kv>
```

### Row features

When an `<option>` has `data-sensitive` (or `data-type="password"`), that row masks its value and shows a visibility toggle inside the value field. Add `data-generate` (opt-in, independent of `data-sensitive`) to show a **Generate** button that fills a random value while the field is empty.

### Sensitive and generated values

`data-sensitive` masks the value behind a visibility toggle. `data-generate` adds a **Generate** button while the field is empty.

```html
<z-kv>
  <select data-fn="data-source" hidden>
    <!-- Standard plain-text row -->
    <option data-key="PUBLIC_URL" value="https://example.com"></option>

    <!-- Sensitive row: masked value + visibility toggle -->
    <option data-key="WEBHOOK_SECRET" value="" data-sensitive></option>

    <!-- Opt-in generator: Generate button shows while the value is empty -->
    <option data-key="SESSION_SECRET" value="" data-sensitive data-generate></option>

    <!-- Sensitive row with existing value (masked by default) -->
    <option data-key="STRIPE_KEY" value="sk_live_987654321" data-sensitive></option>
  </select>
</z-kv>
```

### Multi-line values

`data-textarea` swaps the value input for a textarea, and `data-rows` sets its height. It combines with `data-sensitive` and `data-generate`.

```html
<z-kv>
  <select data-fn="data-source" hidden>
    <option
      data-key="WEBHOOK_PAYLOAD"
      value='{"event": "user.created"}'
      data-textarea
      data-rows="4"
    ></option>
    <option
      data-key="SSH_PRIVATE_KEY"
      value=""
      data-textarea
      data-rows="5"
      data-sensitive
      data-generate
    ></option>
  </select>
</z-kv>
```

### Locked and disabled rows

`data-key-readonly` locks the key only, `data-readonly` locks the key and value, and `data-removable="false"` hides the delete button. A `disabled` option disables the whole row.

```html
<z-kv>
  <select data-fn="data-source" hidden>
    <!-- Strict key: user can edit the value, but cannot rename or delete the row -->
    <option
      data-key="meta-description"
      value="Default page description"
      data-key-readonly
      data-textarea
      data-removable="false"
    ></option>

    <!-- Fully locked system row: neither key nor value can be edited or removed -->
    <option
      data-key="SYSTEM_ID"
      value="sys_01HXYZ"
      data-readonly
      data-removable="false"
    ></option>

    <!-- Disabled legacy row -->
    <option
      data-key="LEGACY_TOKEN"
      value="deprecated_val"
      disabled
    ></option>
  </select>
</z-kv>
```

### Row limits

`noninsertable` stops new rows from being added. `min` and `max` set how many rows the table must have.

```html
<!-- Fixed schema table: cannot add new rows, cannot delete existing rows -->
<z-kv noninsertable>
  <select data-fn="data-source" hidden>
    <option data-key="meta-title" value="" data-key-readonly data-removable="false"></option>
    <option data-key="meta-description" value="" data-key-readonly data-textarea data-removable="false"></option>
  </select>
</z-kv>

<!-- Dynamic table allowing between 2 and 5 rows -->
<div class="mt" style="--mt: 4">
  <z-kv min="2" max="5"></z-kv>
</div>
```

### Form integration

Because `<z-kv>` renders in the Light DOM, every row's value `<input>` or `<textarea>` automatically binds its `name` attribute to that row's key (`option.data.key`).

```html
<form method="POST" action="/api/config">
  <z-kv>
    <select data-fn="data-source" hidden>
      <option data-key="HOST" value="localhost"></option>
      <option data-key="PORT" value="8080"></option>
    </select>
  </z-kv>
  <button type="submit">Save Configuration</button>
</form>
<!-- Submits: HOST=localhost&PORT=8080 -->
```

### Error state

To indicate a validation error state on the component or specific inputs, apply `.z-form-danger` via the `cls` attribute.

```html
<z-kv
  cls="host-inner: z-kv z-form-danger; input: z-input z-form-danger"
></z-kv>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `noninsertable` | `boolean` | `false` | — | Hides the add-row affordances and blocks inserting rows. |
| `max` | `number` | `0` | — | Maximum number of rows (0 = unlimited). |
| `min` | `number` | `1` | — | Minimum number of rows; removal is blocked at the limit (default 1). |
| `aria-label` | `string` | `''` | — | Accessible label of the table (defaults to the `table-label` i18n text). |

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
| `actions` | `z-kv-actions` | ✓ | ✓ | Row actions group (default `z-kv-actions`). |
| `add-button` | `z-button z-kv-add-button` | ✓ | ✓ | Full-width dashed add-row button (default `z-button z-kv-add-button`). |
| `add-wrapper` | `z-kv-add-wrapper` | ✓ | ✓ | Add-row wrapper below the grid (default `z-kv-add-wrapper`). |
| `button` | `z-button z-button-ghost z-button-icon` | ✓ | — | Fallback button class for row buttons (default `z-button z-button-ghost z-button-icon`). |
| `data-actions` | `z-kv-row-actions` | ✓ | ✓ | Row actions cell (default `z-kv-row-actions`). |
| `data-key` | `z-kv-key` | ✓ | ✓ | Key cell (default `z-kv-key`). |
| `data-value` | `z-kv-value` | ✓ | ✓ | Value cell (default `z-kv-value`). |
| `field-actions` | `z-kv-field-actions` | ✓ | ✓ | Inline actions inside the value field: Generate and visibility toggle (default `z-kv-field-actions`). Not rendered when the row has neither. |
| `header-actions` | `z-kv-header-actions` | ✓ | ✓ | Actions column header, visually hidden (default `z-kv-header-actions`). |
| `header-key` | — | ✓ | ✓ | Key column header. |
| `header-row` | `z-kv-header` | ✓ | ✓ | Row holding the column headers (default `z-kv-header`). |
| `header-value` | — | ✓ | ✓ | Value column header. |
| `host-inner` | `z-kv` | ✓ | ✓ | Editor root (default `z-kv`); the default `cls`/`stl` target. |
| `input` | `z-input` | ✓ | — | Shared input styling class (default `z-input`). |
| `key-input` | — | ✓ | — | Key text input. |
| `random-button` | `z-button z-button-ghost z-button-xsmall` | ✓ | — | Generate button inside the value field; rendered only for `data-generate` rows while the value is empty (default `z-button z-button-ghost z-button-xsmall`). |
| `remove-button` | `z-button z-button-ghost z-button-icon` | ✓ | — | Row remove button (default ghost icon button). |
| `row` | `z-kv-row` | ✓ | ✓ | One data row (default `z-kv-row`). |
| `table` | `z-kv-table` | ✓ | ✓ | The key/value grid (default `z-kv-table`, `role="table"`). |
| `textarea` | `z-textarea` | ✓ | — | Shared textarea styling class (default `z-textarea`). |
| `toggle-button` | `z-button z-button-ghost z-button-icon z-button-xsmall` | ✓ | — | Value visibility toggle inside the value field (default ghost xsmall icon button). |
| `value-input` | `z-input` | ✓ | — | Value text input. |
| `value-textarea` | `z-textarea` | ✓ | — | Value textarea (multiline values). |
| `value-wrapper` | `z-kv-field` | ✓ | ✓ | Value field shell that carries the input chrome and hosts inline actions (default `z-kv-field`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-kv-add-border-color` | `var(--z-input)` | `.z-kv-add-button` | `border-color` | Add button dashed border base color. |
| `--z-kv-add-border-color-o` | `var(--z-input-o)` | `.z-kv-add-button` | `border-color` | Add button dashed border opacity. |
| `--z-kv-border-color` | `var(--z-border)` | `.z-kv` | `border-color` | Border base color, mixed with transparency using `--z-kv-border-color-o`. |
| `--z-kv-border-color-o` | `10%` | `.z-kv` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-kv-column-gap` | `0.75rem` | `.z-kv` | `gap` | Horizontal gap between columns. |
| `--z-kv-field-actions-gap` | `0.25rem` | `.z-kv-field` | `column-gap` | Gap between inline field actions. |
| `--z-kv-field-actions-padding` | `0.25rem` | `.z-kv-field` | `padding-inline-end` | End padding of the inline field actions. |
| `--z-kv-field-bg` | `var(--z-form-input-bg)` | `.z-kv-field` | `background-color` | Background of value fields; defaults to `--z-form-input-bg`. |
| `--z-kv-field-border-color` | `var(--z-input)` | `.z-kv-field` | `border-color` | Value field border base color. |
| `--z-kv-field-border-color-o` | `var(--z-input-o)` | `.z-kv-field` | `border-color` | Value field border opacity. |
| `--z-kv-field-focus-ring-color` | `var(--z-focus)` | `.z-kv-field` | `outline-color` | Value field focus ring base color (switches to danger when the inner field has `z-form-danger`). |
| `--z-kv-field-focus-ring-color-o` | `100%` | `.z-kv-field` | `outline-color` | Value field focus ring opacity. |
| `--z-kv-field-height` | `calc(var(--z-global-font-size) * var(--z-interactive-height-multiplier))` | `.z-kv` | `height`, `min-height` | Single-line field height used to align row actions. |
| `--z-kv-key-column` | `minmax(0, 1fr)` | `.z-kv` | `grid-template-columns` | Grid track size of the key column. |
| `--z-kv-padding` | `1.25rem` | `.z-kv` | `padding` | Inner padding of the editor. |
| `--z-kv-row-gap` | `0.75rem` | `.z-kv` | `gap`, `margin-top` | Vertical gap between rows. |
| `--z-kv-value-column` | `minmax(0, 2fr)` | `.z-kv` | `grid-template-columns` | Grid track size of the value column. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `actions-label` | `` | Accessible label of the actions group. |
| `add-button-text` | `` | Add-row button text. |
| `add-row-label` | `` | Accessible label of the add button. |
| `generate-button-text` | `` | Visible text of the Generate button. |
| `generate-random-label` | `` | Accessible label of random-value buttons. |
| `header-key` | `` | Key column header text. |
| `header-value` | `` | Value column header text. |
| `key-label` | `` | Accessible label of key inputs. |
| `placeholder-key` | `` | Placeholder of key inputs. |
| `placeholder-value` | `` | Placeholder of value inputs. |
| `remove-row-label` | `` | Accessible label of remove buttons. |
| `table-label` | `` | Accessible label of the grid. |
| `toggle-visibility-label` | `` | Accessible label of visibility toggles. |
| `value-label` | `` | Accessible label of value inputs. |

## Icon Keys

| Key | Used in | Description |
| --- | --- | --- |
| `eye` | `toggle-button` | Show-value toggle icon. |
| `eye-off` | `toggle-button` | Hide-value toggle icon. |
| `plus` | `add-button` | Add-row button icon. |
| `trash-2` | `remove-button` | Remove-row button icon. |
| `wand` | `random-button` | Generate button icon. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-action` | — | `descendant` | `marker` | Marks row action buttons. |
| `data-field` | `key`, `value` | `descendant` | `marker` | Marks key/value fields (`key` or `value`). |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-part` | `add-button` | `descendant` | `marker` | Marks the add button in adopted server-rendered DOM (`data-part="add-button"`). |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |
| `data-row-index` | — | `descendant` | `marker` | Set by the component on each row to its index. |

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
      | `data-disabled-key` | — | `string` | Alias of `data-key-disabled`; disables only the key input for this row. |
      | `data-disabled-value` | — | `string` | Alias of `data-value-disabled`; disables only the value field for this row. |
      | `data-generate` | — | `string` | Shows a Generate button inside the value field that fills a random value while the value is empty. Opt-in; independent of `data-sensitive`. |
      | `data-key` | — | `string` | Explicit key for this row; defaults to the option text when it differs from the value. |
      | `data-key-disabled` | — | `string` | Disables only the key input for this row. |
      | `data-key-placeholder` | — | `string` | Placeholder text for this row's key input. |
      | `data-key-readonly` | — | `string` | Makes only the key input read-only for this row. |
      | `data-placeholder` | — | `string` | Fallback placeholder text for this row's value field. |
      | `data-placeholder-key` | — | `string` | Alias of `data-key-placeholder`; placeholder text for this row's key input. |
      | `data-placeholder-value` | — | `string` | Alias of `data-value-placeholder`; placeholder text for this row's value field. |
      | `data-readonly` | — | `string` | Makes both the key and value inputs read-only for this row. |
      | `data-readonly-key` | — | `string` | Alias of `data-key-readonly`; makes only the key input read-only for this row. |
      | `data-readonly-value` | — | `string` | Alias of `data-value-readonly`; makes only the value field read-only for this row. |
      | `data-removable` | — | `string` | Set to `false` to prevent removing this row. |
      | `data-rows` | — | `string` | Number of visible text rows when the value cell renders as a `<textarea>` (default 3). |
      | `data-sensitive` | — | `string` | Masks the value input as a password field with a visibility toggle inside the value field. |
      | `data-textarea` | — | `string` | Renders the value cell as a multiline `<textarea>` instead of a single-line input. |
      | `data-type` | — | `string` | Row value field type override (`password` for sensitive masking or `textarea` for multiline). |
      | `data-value-disabled` | — | `string` | Disables only the value field for this row. |
      | `data-value-placeholder` | — | `string` | Placeholder text for this row's value field. |
      | `data-value-readonly` | — | `string` | Makes only the value field read-only for this row. |

  - `<option>` — One ungrouped option entry.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `value` | — | `string` | Value carried by this option in the parsed data. |
    | `disabled` | — | `boolean` | Makes the option non-selectable. |
    | `selected` | — | `boolean` | Marks the option as initially selected. |
    | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated. |
    | `data-disabled-key` | — | `string` | Alias of `data-key-disabled`; disables only the key input for this row. |
    | `data-disabled-value` | — | `string` | Alias of `data-value-disabled`; disables only the value field for this row. |
    | `data-generate` | — | `string` | Shows a Generate button inside the value field that fills a random value while the value is empty. Opt-in; independent of `data-sensitive`. |
    | `data-key` | — | `string` | Explicit key for this row; defaults to the option text when it differs from the value. |
    | `data-key-disabled` | — | `string` | Disables only the key input for this row. |
    | `data-key-placeholder` | — | `string` | Placeholder text for this row's key input. |
    | `data-key-readonly` | — | `string` | Makes only the key input read-only for this row. |
    | `data-placeholder` | — | `string` | Fallback placeholder text for this row's value field. |
    | `data-placeholder-key` | — | `string` | Alias of `data-key-placeholder`; placeholder text for this row's key input. |
    | `data-placeholder-value` | — | `string` | Alias of `data-value-placeholder`; placeholder text for this row's value field. |
    | `data-readonly` | — | `string` | Makes both the key and value inputs read-only for this row. |
    | `data-readonly-key` | — | `string` | Alias of `data-key-readonly`; makes only the key input read-only for this row. |
    | `data-readonly-value` | — | `string` | Alias of `data-value-readonly`; makes only the value field read-only for this row. |
    | `data-removable` | — | `string` | Set to `false` to prevent removing this row. |
    | `data-rows` | — | `string` | Number of visible text rows when the value cell renders as a `<textarea>` (default 3). |
    | `data-sensitive` | — | `string` | Masks the value input as a password field with a visibility toggle inside the value field. |
    | `data-textarea` | — | `string` | Renders the value cell as a multiline `<textarea>` instead of a single-line input. |
    | `data-type` | — | `string` | Row value field type override (`password` for sensitive masking or `textarea` for multiline). |
    | `data-value-disabled` | — | `string` | Disables only the value field for this row. |
    | `data-value-placeholder` | — | `string` | Placeholder text for this row's value field. |
    | `data-value-readonly` | — | `string` | Makes only the value field read-only for this row. |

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

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-kv` | `root` | `z-kv` | Root class of the editor (card chrome, container for the narrow layout). |
| `.z-kv-actions` | `state` | `.z-kv` | Row actions group layout. |
| `.z-kv-add-button` | `element` | `.z-kv` | Full-width dashed add button. |
| `.z-kv-add-wrapper` | `state` | `.z-kv` | Add-row wrapper layout. |
| `.z-kv-field` | `state` | `.z-kv` | Value field shell: border, radius, focus ring; the inner input/textarea is borderless. |
| `.z-kv-field-actions` | `state` | `.z-kv` | Inline actions inside the value field. |
| `.z-kv-header` | `state` | `.z-kv` | Header row (subgrid). |
| `.z-kv-header-actions` | `state` | `.z-kv` | Visually hidden actions header. |
| `.z-kv-key` | `state` | `.z-kv` | Key cell. |
| `.z-kv-row` | `state` | `.z-kv` | Data row (subgrid). |
| `.z-kv-row-actions` | `state` | `.z-kv` | Row actions cell. |
| `.z-kv-table` | `state` | `.z-kv` | Three-column grid (key, value, actions). |
| `.z-kv-value` | `state` | `.z-kv` | Value cell. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Mod+Enter` | Adds a new row (unless `noninsertable`). | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `actions` | `aria-label="${actionsLabel}"`, `role="group"` | Actions group: `role="group"` labeled by `actions-label`. |
| `add-button` | `aria-label="${addRowLabel}"` | Add button labeled by `add-row-label`. |
| `add-wrapper` | — | Add-row wrapper; no ARIA attributes. |
| `data-actions` | `role="cell"` | Actions cell: `role="cell"`. |
| `data-key` | `role="cell"` | Key cell: `role="cell"`. |
| `data-value` | `role="cell"` | Value cell: `role="cell"`. |
| `field-actions` | — | Inline field actions; no ARIA attributes. |
| `header-actions` | `role="columnheader"` | Actions header: `role="columnheader"`. |
| `header-key` | `role="columnheader"` | Key header: `role="columnheader"`. |
| `header-row` | `role="row"` | Header row: `role="row"`. |
| `header-value` | `role="columnheader"` | Value header: `role="columnheader"`. |
| `host-inner` | — | Editor root; no static ARIA attributes. |
| `key-input` | `aria-label="${keyLabel}"` | Key input labeled by `key-label`. |
| `random-button` | `aria-label="${randomLabel}"` | Random-value button labeled by `generate-random-label`. |
| `remove-button` | `aria-label="${removeLabel}"` | Remove button labeled by `remove-row-label`. |
| `row` | `role="row"` | Data row: `role="row"`. |
| `table` | `aria-label="${tableLabel}"`, `role="table"` | Grid: `role="table"` labeled by `table-label`. |
| `toggle-button` | `aria-label="${toggleLabel}"`, `aria-pressed="${isVisible ? 'true' : 'false'}"` | Visibility toggle labeled by `toggle-visibility-label`, `aria-pressed` reflects visibility. |
| `value-input` | `aria-label="${valueLabel}"` | Value input labeled by `value-label`. |
| `value-textarea` | `aria-label="${valueLabel}"` | Value textarea labeled by `value-label`. |
| `value-wrapper` | — | Value field shell; no ARIA attributes. |

> The editor is a labeled ARIA table built from divs; every input and action button carries an i18n-backed label. The actions column header is visually hidden but exposed to assistive tech.

## Notes

- Initial rows come from the shared `data-source` select: the option text is the key and the option value is the value.
- Masked values toggle between password-style and plain text per row; `data-generate` rows show a Generate button while the value is empty.
- Below a 32rem container width the key and remove button share a line and the value field moves underneath.
- Built-in CSS skeleton reserves layout space automatically before JS upgrades (`skeleton.css`); no manual height wrapper is needed. Its height is derived from the `data-source` options (up to 8 rows and 3 textarea rows, each assumed 3 lines), `min` (where typed `attr()` is supported), `noninsertable`, and the stacked layout below 32rem.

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
- [Table](https://0build.dev/docs/components/table.md)
