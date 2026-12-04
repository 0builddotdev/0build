# Tag Input (`<z-input-tag>`)

> Token input that turns typed text into removable, editable tags, with validation, slugify, and duplicate control.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

Use `<z-input-tag>` to let users create and manage a list of tags or keywords.

```html
<form class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag placeholder="Add a fruit"></z-input-tag>
</form>
```

### Tag states

You can use the `cls` attribute to customize tag styling. This allows you to add visual cues to your tags, making it easier to convey different types of information or categorizations.

```html
<form>
  <div class="[min-h]" style="--min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-primary"
      placeholder="Add a tag"
      value="Featured,Recommended,Verified"
    ></z-input-tag>
  </div>

  <div class="mt [min-h]" style="--mt: 4; --min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-secondary"
      placeholder="Add a tag"
      value="Category,Topic,Tag,Label,Filter"
    ></z-input-tag>
  </div>

  <div class="mt [min-h]" style="--mt: 4; --min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-danger"
      placeholder="Add a tag"
      value="Deprecated,Error,Unsupported"
    ></z-input-tag>
  </div>

  <div class="mt [min-h]" style="--mt: 4; --min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-success"
      placeholder="Add a tag"
      value="Approved,Completed,Solved,Paid"
    ></z-input-tag>
  </div>

  <div class="mt [min-h]" style="--mt: 4; --min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-warning"
      placeholder="Add a tag"
      value="Pending,Review,Beta,Hold"
    ></z-input-tag>
  </div>

  <div class="mt [min-h]" style="--mt: 4; --min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-info"
      placeholder="Add a tag"
      value="Note,Documentation,Help,Update"
    ></z-input-tag>
  </div>

  <div class="mt [min-h]" style="--mt: 4; --min-h: 2.875rem">
    <z-input-tag
      cls="tag: z-tag z-tag-muted"
      placeholder="Add a tag"
      value="Archived,Hidden,Ignored,Draft"
    ></z-input-tag>
  </div>
</form>
```

### Capturing values

There are several ways to capture values from the `<z-input-tag>` component. The simplest approach is to add a `name` attribute to the component.

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-input-tag name="tags" form="my-form"></z-input-tag>
```

### Prepopulating values

To prepopulate the Input Tag component with existing values, simply pass the `value` attribute with a comma-separated list of tag values. This allows you to initialize the component with a set of default tags, making it easier for users to build upon or edit existing data.

```html
<form class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag
    placeholder="Add a fruit"
    value="Apple,Mango,Lemon"
  ></z-input-tag>
</form>
```

### Allow duplicates

By default, duplicate tags are prevented. Add the `allow-duplicates` attribute to permit repeated tag values.

```html
<form class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag allow-duplicates placeholder="Add a fruit"></z-input-tag>
</form>
```

### Maximum tags

Limit the number of tags that can be added with the `max-tags` attribute. Set to 0 for unlimited (default).

```html
<form class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag max-tags="3" placeholder="Add a fruit"></z-input-tag>
</form>
```

### Custom delimiters

By default, tags are created when pressing <kbd>Enter</kbd> or comma (`,`). Customize delimiters with the `delimiters` attribute.

```html
<!-- Use comma, semicolon, or space as delimiters -->
<z-input-tag delimiters=",; "></z-input-tag>
```

### Slugifying tags

By default, user-submitted tags will be added exactly as they are entered. ), simply add the `slugify` attribute to the `<z-input-tag>` element.

```html
<form class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag
    placeholder="Add a tag"
    slugify
    value="fan-fiction"
  ></z-input-tag>
</form>
```

### Disable input

To prevent user input, add the `disabled` attribute to the `<z-input-tag>` element. This will disable input field, prevent tags editing and removal.

```html
<form class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag
    placeholder="Add a tag"
    slugify
    value="Verified,Exclusive"
    cls="tag: z-tag z-tag-primary"
    disabled
  ></z-input-tag>
</form>
```

### Error state

To indicate an error state in the form, simply add the `.z-form-danger` class to the `cls` attribute. This will apply a "danger" state to the component, providing visual feedback to the user.

```html
<form class="space-y" style="--space-y: 2">
  <label
    class="z-form-label color display-block"
    style="--color: var(--z-danger)"
  >
    Tags
  </label>
  <div class="z-form-controls [min-h]" style="--min-h: 2.875rem">
    <z-input-tag
      cls="z-input-tag z-form-danger"
      placeholder="Add a tag"
    ></z-input-tag>
  </div>
  <p class="z-form-help color" style="--color: var(--z-danger)">
    This field is required.
  </p>
</form>
```

### Preventing layout shift

When loading Web Components, a brief delay may cause a flash of unstyled content. To mitigate this issue, consider setting a predefined height on the parent element to prevent layout shift and ensure a smooth user experience.

```html
<div class="[min-h]" style="--min-h: 2.875rem">
  <z-input-tag></z-input-tag>
</div>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `maxlength` | `number` | `20` | — | Maximum characters per tag (default 20). |
| `minlength` | `number` | `1` | — | Minimum characters per tag (default 1). |
| `slugify` | `boolean` | `false` | — | Slugifies tag values (lowercase, hyphenated) before committing. |
| `slugify-options` | `string` | `''` | — | JSON options passed to the slugify helper (e.g. replacement characters). |
| `delimiters` | `string` | `','` | — | Characters that commit the current text as a tag (default `,`). |
| `allow-duplicates` | `boolean` | `false` | — | Allows the same tag more than once. |
| `max-tags` | `number` | `0` | — | Maximum number of tags (0 = unlimited). |
| `add-on-blur` | `boolean` | `true` | — | Commits the pending text as a tag when the input loses focus (default true). |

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

Default `cls` target: `wrapper`. Default `stl` target: `wrapper`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `error` | `sr-only` | ✓ | ✓ | Validation message region (default `sr-only`). |
| `host-inner` | — | ✓ | ✓ | Rendered root wrapper. |
| `input` | — | ✓ | ✓ | The text input for new tags. |
| `tag` | `z-tag z-tag-secondary` | ✓ | — | One tag chip (default `z-tag z-tag-secondary`). |
| `tag-list` | `z-input-tag-list` | ✓ | ✓ | List of committed tags (default `z-input-tag-list`). |
| `tag-remove` | — | ✓ | — | Tag remove button. |
| `tag-text` | — | ✓ | — | Tag label, click to edit (button role). |
| `wrapper` | `z-input-tag` | ✓ | ✓ | The tag field wrapper (default `z-input-tag`); the default `cls`/`stl` target. |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-input-tag-border-color` | `var(--z-input)` | `.z-input-tag` | `border-color` | Border base color, mixed with transparency using `--z-input-tag-border-color-o`. |
| `--z-input-tag-border-color-o` | `var(--z-input-o)` | `.z-input-tag` | `border-color` | Border opacity percentage used in the border color mix. |
| `--z-input-tag-border-width` | `1px` | `.z-input-tag` | `border-width` | Border width of the tag field. |
| `--z-input-tag-focus-ring-color` | `var(--z-focus)` | `.z-input-tag` | `outline-color` | Focus ring base color, mixed with transparency using `--z-input-tag-focus-ring-color-o`. |
| `--z-input-tag-focus-ring-color-o` | `100%` | `.z-input-tag` | `outline-color` | Focus ring opacity percentage used in the mix. |
| `--z-input-tag-gap` | `0.25rem` | `.z-input-tag` | `gap` | Gap between the tag list and the input. |
| `--z-input-tag-input-color` | `var(--z-bg-f)` | `.z-input-tag input` | `color` | Text base color of the inner input, mixed with transparency using `--z-input-tag-input-color-o`. |
| `--z-input-tag-input-color-o` | `100%` | `.z-input-tag input` | `color` | Text opacity percentage used in the input color mix. |
| `--z-input-tag-input-min-height` | `1.75rem` | `.z-input-tag input` | `min-height` | Minimum height of the inner text input. |
| `--z-input-tag-input-padding` | `0 0.25rem` | `.z-input-tag input` | `padding` | Padding of the inner text input. |
| `--z-input-tag-list-gap` | `0.25rem` | `.z-input-tag-list` | `gap` | Gap between tag chips. |
| `--z-input-tag-min-height` | `2.5rem` | `.z-input-tag` | `min-height` | Minimum height of the tag field. |
| `--z-input-tag-padding` | `0.5rem` | `.z-input-tag` | `padding` | Inner padding of the tag field. |
| `--z-input-tag-radius` | `var(--z-form-input-radius)` | `.z-input-tag` | `border-radius` | Corner radius of the tag field. |
| `--z-input-tag-shadow` | `var(--z-form-input-shadow)` | `.z-input-tag` | `box-shadow` | Box shadow of the tag field. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `duplicate-error` | `Tag already exists` | Error shown for a duplicate tag. |
| `edit-label` | `Edit tag` | Prefix of the edit-tag button label. |
| `input-label` | `Tag input` | Accessible label of the tag input. |
| `max-length-error` | `Tag cannot exceed {max} characters` | Error template with `{max}` for too-long tags. |
| `max-tags-error` | `Maximum {max} tags allowed` | Error template with `{max}` when the tag limit is reached. |
| `min-length-error` | `Tag must be at least {min} characters` | Error template with `{min}` for too-short tags. |
| `placeholder` | `Add a tag...` | Placeholder of the tag input. |
| `remove-label` | `Remove tag` | Prefix of the remove-tag button label. |
| `tag-list-label` | `Tags` | Accessible label of the tag list. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-input-tag:input` | — | `{ value: string \| string[] }` | Fires when the tag list changes; `detail.value` carries the tags as a string array. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-disabled` | — | `descendant` | `marker` | Set on the wrapper while the control is disabled. |
| `data-has-error` | — | `descendant` | `marker` | Set on the wrapper while a validation error is shown. |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |
| `data-tag-index` | — | `descendant` | `marker` | Set by the component on each tag to its index. |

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

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-input-tag` | `root` | `z-input-tag` | Root class of the tag field. |
| `.z-input-tag-list` | `state` | `.z-input-tag` | The flex list of tag chips. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `Enter` | Commits the pending text as a tag. | — |
| `Backspace` | Removes the last tag when the input is empty. | The input is empty. |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `error` | `aria-live="polite"`, `role="alert"` | Validation message: `role="alert"` with `aria-live="polite"`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `input` | `aria-describedby="${this.$error ? 'tag-error' : ''}"`, `aria-invalid="${!!this.$error}"`, `aria-label="${inputLabel}"`, `role="textbox"` | Text input: `role="textbox"` labeled by `input-label`, `aria-invalid` and `aria-describedby` point at the error while invalid. |
| `tag` | `role="listitem"` | Tag chip: `role="listitem"`. |
| `tag-list` | `aria-label="${tagListLabel}"`, `role="list"` | Tag list: `role="list"` labeled by `tag-list-label`. |
| `tag-remove` | `aria-label="${removeLabel}: ${tag}"` | Remove button labeled `remove-label: <tag>`. |
| `tag-text` | `aria-label="${editLabel}: ${tag}"`, `role="button"` | Tag label: `role="button"` labeled `edit-label: <tag>`. |
| `wrapper` | — | Tag field wrapper; no ARIA attributes. |

> Validation errors are announced through the alert region and linked to the input with `aria-describedby`.

> The value submits through hidden inputs named `name[]`.

## Notes

- Tags are committed on delimiter characters, Enter, or blur (when `add-on-blur`); clicking a tag's text edits it in place.
- Length, duplicate, and count violations show the matching i18n error and block the commit.

## Guides

- [Introduction](https://next.0build.dev/docs/guides/introduction.md)
- [Theming](https://next.0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
- [Gradients](https://next.0build.dev/docs/guides/gradients.md)

## Related

- [Select](https://next.0build.dev/docs/components/select.md)
- [PIN Input](https://next.0build.dev/docs/components/input-pin.md)
