# File Input (`<z-input-file>`)

> Headless file input: your markup supplies the dropzone, browse button, and file list; the component adds drag-and-drop, validation, previews, and keeps a real file input in sync for form posts.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

The `<z-input-file>` component is headless: it ships no styles and renders whatever you put in its `template`. Mark the parts with data attributes and the component wires them up: `data-dropzone` receives dropped files, `data-browse` opens the file picker, and `data-list` gets one copy of the `item` template per file.

Inside the item template, `data-name`, `data-size`, and `data-type` are filled with the file's details, `data-preview` shows image files, and `data-remove` removes the file.

```html
<style>
  @layer base {
    .file-drop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 2rem 1rem;
      text-align: center;
      border: 2px dashed color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);
      border-radius: var(--z-global-radius);
    }

    .file-drop[data-dragover] {
      border-color: var(--z-primary);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    .file-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }

    .file-list:empty {
      display: none;
    }

    .file-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      border-radius: var(--z-global-radius);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    .file-item img {
      width: 2.5rem;
      height: 2.5rem;
      object-fit: cover;
      border-radius: var(--z-global-radius);
    }

    .file-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .file-remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--z-muted-f);
      cursor: pointer;
    }

    .file-remove:hover {
      color: var(--z-bg-f);
    }
  }
</style>

<z-input-file multiple>
  <template data-fn="template">
    <div class="file-drop" data-dropzone>
      <div>Drop files here</div>
      <button type="button" class="z-button z-button-default z-button-small" data-browse>
        Browse files
      </button>
    </div>
    <ul class="file-list" data-list></ul>
  </template>
  <template data-fn="item">
    <li class="file-item">
      <img data-preview />
      <span class="file-name" data-name></span>
      <span class="z-text-small color" style="--color: var(--z-muted-f)" data-size></span>
      <button type="button" class="file-remove" data-remove>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </li>
  </template>
</z-input-file>
```

### Dropzone as button

Leave out `data-browse` and the dropzone becomes the button itself. Clicking it, or pressing Enter or Space while it has focus, opens the file picker. The component adds `role="button"` and `tabindex="0"` for you.

```html
<style>
  @layer base {
    .file-drop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 2rem 1rem;
      text-align: center;
      border: 2px dashed color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);
      border-radius: var(--z-global-radius);
    }

    .file-drop[data-dragover] {
      border-color: var(--z-primary);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    .file-drop[role='button'] {
      cursor: pointer;
    }
  }
</style>

<z-input-file>
  <template data-fn="template">
    <div class="file-drop" data-dropzone>
      <div>Click or drop a file</div>
      <div class="z-text-small color" style="--color: var(--z-muted-f)">One file, any type</div>
    </div>
  </template>
</z-input-file>
```

### Image previews

Put an `<img data-preview>` in the item template to show image files. Previews use object URLs, which are released when the file is removed. For files that aren't images, the preview element is hidden.

```html
<style>
  @layer base {
    .file-drop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 2rem 1rem;
      text-align: center;
      border: 2px dashed color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);
      border-radius: var(--z-global-radius);
    }

    .file-drop[data-dragover] {
      border-color: var(--z-primary);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    .file-drop[role='button'] {
      cursor: pointer;
    }

    .file-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(6rem, 1fr));
      gap: 0.5rem;
      margin-top: 0.75rem;
    }

    .file-grid:empty {
      display: none;
    }

    .file-tile {
      position: relative;
      aspect-ratio: 1;
      overflow: hidden;
      border-radius: var(--z-global-radius);
    }

    .file-tile img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .file-tile button {
      position: absolute;
      top: 0.25rem;
      right: 0.25rem;
    }
    .file-remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--z-muted-f);
      cursor: pointer;
    }

    .file-remove:hover {
      color: var(--z-bg-f);
    }

    .file-tile .file-remove {
      color: #fff;
      filter: drop-shadow(0 1px 2px rgb(0 0 0 / 0.6));
    }

    .file-tile .file-remove:hover {
      color: #fff;
      opacity: 0.8;
    }
  }
</style>

<z-input-file multiple accept="image/*">
  <template data-fn="template">
    <div class="file-drop" data-dropzone>
      <div>Click or drop images</div>
    </div>
    <ul class="file-grid" data-list></ul>
  </template>
  <template data-fn="item">
    <li class="file-tile">
      <img data-preview />
      <button type="button" class="file-remove" data-remove>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </li>
  </template>
</z-input-file>
```

### Validation

Use `accept`, `max-size`, and `max-files` to limit what can be added. They are checked on drop as well as in the picker. Each refused file fires `z-input-file:reject` with the file and a reason: `accept`, `max-size`, `max-files`, or `duplicate`.

```html
<style>
  @layer base {
    .file-drop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 2rem 1rem;
      text-align: center;
      border: 2px dashed color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);
      border-radius: var(--z-global-radius);
    }

    .file-drop[data-dragover] {
      border-color: var(--z-primary);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    .file-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }

    .file-list:empty {
      display: none;
    }

    .file-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      border-radius: var(--z-global-radius);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    .file-item img {
      width: 2.5rem;
      height: 2.5rem;
      object-fit: cover;
      border-radius: var(--z-global-radius);
    }

    .file-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .file-remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--z-muted-f);
      cursor: pointer;
    }

    .file-remove:hover {
      color: var(--z-bg-f);
    }
  }
</style>

<z-input-file id="file-validation" multiple accept=".pdf,image/*" max-size="2mb" max-files="3">
  <template data-fn="template">
    <div class="file-drop" data-dropzone>
      <div>PDFs or images, up to 2 MB each, 3 files at most</div>
      <button type="button" class="z-button z-button-default z-button-small" data-browse>
        Browse files
      </button>
    </div>
    <ul class="file-list" data-list></ul>
  </template>
  <template data-fn="item">
    <li class="file-item">
      <img data-preview />
      <span class="file-name" data-name></span>
      <span class="z-text-small color" style="--color: var(--z-muted-f)" data-size></span>
      <button type="button" class="file-remove" data-remove>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </li>
  </template>
</z-input-file>

<p
  class="z-text-small color mt"
  style="--color: var(--z-danger); --mt: 2"
  id="file-validation-error"
></p>

<script>
  const reasons = {
    accept: 'is not a PDF or image',
    'max-size': 'is larger than 2 MB',
    'max-files': 'is over the 3-file limit',
    duplicate: 'is already added',
  };

  document.getElementById('file-validation').addEventListener('z-input-file:reject', event => {
    const { file, reason } = event.detail;

    document.getElementById('file-validation-error').textContent =
      `${file.name} ${reasons[reason]}.`;
  });
</script>
```

### Capturing values

Add a `name` attribute to submit the files with a form. The component keeps a real `<input type="file">` in sync, so a normal form post sends the files with no upload code. With `multiple`, the files are sent as `name[]`. Use `enctype="multipart/form-data"` on the form, as with any file upload.

```html
<form method="POST" action="/upload" enctype="multipart/form-data">
  <z-input-file name="attachments" multiple>
    <template data-fn="template">
      <button type="button" data-browse>Choose files</button>
    </template>
  </z-input-file>

  <button type="submit">Upload</button>
</form>
```

To work with the files in JavaScript, listen for `z-input-file:input`. Its `event.detail.files` holds the selected `File` objects. The same list is available as the element's `files` property.

```html
<script>
  document.querySelector('z-input-file').addEventListener('z-input-file:input', event => {
    console.log(event.detail.files);
  });
</script>
```

### Styling states

Since the component ships no CSS, it exposes its state as attributes you can style:

- `data-dragover` is set on the dropzone (and the wrapper) while files are dragged over it.
- `data-has-files` and `data-count` are set on the wrapper.
- `data-file-type` is set on each item with the file's MIME type.

```html
<style>
  .file-drop[data-dragover] {
    border-color: var(--z-primary);
  }

  [data-host-inner]:not([data-has-files]) .file-list {
    display: none;
  }

  .file-item[data-file-type='application/pdf'] {
    color: var(--z-danger);
  }
</style>
```

### Disable input

Add the `disabled` attribute to stop picking, dropping, and removing files. Browse and remove buttons are disabled for you; style the dropzone yourself.

```html
<style>
  @layer base {
    .file-drop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 2rem 1rem;
      text-align: center;
      border: 2px dashed color-mix(in srgb, var(--z-border) var(--z-border-o), transparent);
      border-radius: var(--z-global-radius);
    }

    .file-drop[data-dragover] {
      border-color: var(--z-primary);
      background-color: color-mix(in srgb, var(--z-muted) var(--z-muted-o), transparent);
    }

    [data-disabled='true'] .file-drop {
      opacity: 0.5;
    }
  }
</style>

<z-input-file disabled>
  <template data-fn="template">
    <div class="file-drop" data-dropzone>
      <div>Uploads are closed</div>
      <button type="button" class="z-button z-button-default z-button-small" data-browse>
        Browse files
      </button>
    </div>
  </template>
</z-input-file>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | — | Allows several files; new picks and drops are added to the selection instead of replacing it. Submits as `name[]`. |
| `accept` | `string` | `''` | — | Allowed types, same syntax as the native attribute: `.ext`, `type/*`, or an exact MIME type, comma-separated. Also enforced on drop. |
| `max-size` | `string` | `''` | — | Maximum size per file, such as `500kb`, `5mb`, `1gb`, or a plain byte count. |
| `max-files` | `number` | `0` | — | Maximum number of files in `multiple` mode (0 = no limit). |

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
| `host-inner` | — | ✓ | ✓ | Wrapper around the rendered template and the native input; no default class. The default `cls`/`stl` target. |
| `native` | — | ✓ | — | The visually hidden `<input type="file">` that carries the files in form submissions. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `browse` | `Choose files` | Accessible label given to a dropzone that acts as the browse button and has no text of its own. |
| `remove` | `Remove {name}` | Accessible label of each remove button, with `{name}` for the file name. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-input-file:input` | — | `{ files: File[]; value: string[] }` | Fires when the selection changes. Detail: `files` (array of `File`) and `value` (array of file names). |
| `z-input-file:reject` | — | `{ file: File; reason: InputFileRejectReason }` | Fires once per refused file. Detail: `file` and `reason` (`accept`, `max-size`, `max-files`, or `duplicate`). |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `addFiles()` | `incoming: Iterable<File>` | `void` | Adds files as if picked or dropped; the same validation and events apply. |
| `browse()` | — | `void` | Opens the native file picker. |
| `clear()` | — | `void` | Removes all files. |
| `removeAt()` | `index: number` | `void` | Removes the file at the given index. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-browse` | — | `descendant` | `config` | Marks an element that opens the file picker. |
| `data-disabled` | — | `descendant` | `marker` | Set on the root to reflect the disabled state. |
| `data-dropzone` | — | `descendant` | `config` | Marks the drop target. Without `data-browse`, it also opens the picker on click, Enter, or Space and gets `role="button"` and `tabindex="0"`. |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-index` | — | `descendant` | `read-only` | Set on each rendered item root to its position in the selection. |
| `data-list` | — | `descendant` | `config` | Container that receives one clone of the `item` template per file. |
| `data-name` | — | `descendant` | `config` | Inside the item template: filled with the file name. |
| `data-preview` | — | `descendant` | `config` | Inside the item template: an `<img>` that shows image files. Hidden for other types. |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |
| `data-remove` | — | `descendant` | `config` | Inside the item template: removes that file when clicked. |
| `data-size` | — | `descendant` | `config` | Inside the item template: filled with the formatted file size. |
| `data-type` | — | `descendant` | `config` | Inside the item template: filled with the MIME type. |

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

- `<template data-fn="item">` — Template for one file in the list (`<template data-fn="item">`). Its first element is the item root.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `item` | Marks the template as the item template (value: `item`). |
  | `data-reactive` | — | `boolean` | Not used by this component; the item template is read once when the component connects. |

- `<template data-fn="template">` — Deferred content template mounted by the base class.

  | Attribute | Required | Type | Description |
  | --- | --- | --- | --- |
  | `data-fn` | ✓ | `template` | Marks the template for deferred mounting (value: `template`). |
  | `data-reactive` | — | `boolean` | Re-parses the template when it mutates. |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `host-inner` | — | Wrapper; no ARIA attributes. |
| `native` | `aria-hidden="true"` | Hidden from assistive tech with `aria-hidden` and `tabindex="-1"`; the dropzone or browse button is the interactive control. |

> Use a real `<button type="button">` for `data-browse` and `data-remove`; remove buttons get an `aria-label` naming the file unless you set one.

> A dropzone without a browse button becomes a focusable `role="button"`; give it visible text or it is labeled by the `browse` i18n text.

## Notes

- The component ships no styles. It sets attributes for you to style: `data-dragover` on the dropzone and root while files are dragged over, `data-has-files` and `data-count` on the root, and `data-file-type` on each item root.
- Files are written to the native input with `DataTransfer`, so a plain form post sends them with no JavaScript upload code. `required` works the same way.
- Without an `item` template or `data-list`, nothing is rendered for the list; listen to `z-input-file:input` and render it yourself.
- Duplicate files (same name, size, and modified time) are refused with reason `duplicate`.
- Image previews use object URLs, which are revoked when the file is removed or the component disconnects.
- A form reset clears the selection.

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
- [Form](https://0build.dev/docs/components/form.md)
