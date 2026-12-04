# Form (`.z-input`)

> Styling for native form controls: inputs, selects, textareas, radios, checkboxes, ranges, toggle switches, labels, icons, sizes, and selectable card/field layouts.

- **Kind:** css
- **Category:** inputs

## Examples

### Usage

Add one of the following classes to form controls inside a `<form>` element to define them.

```html
<form>
  <fieldset class="z-fieldset space-y" style="--space-y: 4">
    <div class="">
      <input
        class="z-input"
        type="text"
        placeholder="Input"
        aria-label="Input"
      />
    </div>

    <div class="">
      <select class="z-select" aria-label="Select">
        <option>Option 01</option>
        <option>Option 02</option>
      </select>
    </div>

    <div class="">
      <textarea
        class="z-textarea"
        rows="5"
        placeholder="Textarea"
        aria-label="Textarea"
      ></textarea>
    </div>

    <div class="">
      <label class="mr" style="--mr: 2">
        <input
          class="z-radio mr"
          style="--mr: 1"
          type="radio"
          name="radio2"
          checked
        />
        Option 1
      </label>
      <label>
        <input class="z-radio mr" style="--mr: 1" type="radio" name="radio2" />
        Option 2
      </label>
    </div>

    <div class="">
      <label class="mr" style="--mr: 2">
        <input class="z-checkbox mr" style="--mr: 1" type="checkbox" checked />
        Option 1
      </label>
      <label
        ><input class="z-checkbox mr" style="--mr: 1" type="checkbox" /> Option
        2</label
      >
    </div>

    <div class="">
      <input
        class="z-range"
        type="range"
        value="2"
        min="0"
        max="10"
        step="0.1"
        aria-label="Range"
      />
    </div>
  </fieldset>
</form>
```

### Destructive modifier

Add the `.z-form-danger` class to an `<input>`, `<select>` or `<textarea>` element to notify the user that the value is not validated.

```html
<div>
  <input
    class="z-input z-form-danger"
    type="text"
    placeholder="form-danger"
    aria-label="form-danger"
    value="form-danger"
  />
</div>

<div class="mt" style="--mt: 4">
  <input
    class="z-input"
    type="text"
    placeholder="disabled"
    aria-label="disabled"
    value="disabled"
    disabled
  />
</div>
```

### Size modifiers

There are several size modifiers available. Just add one of the following classes to make the form smaller or larger.

```html
<form>
  <div class="">
    <input
      class="z-input z-form-xsmall"
      type="text"
      placeholder="xs"
      aria-label="xs"
    />
  </div>

  <div class="mt" style="--mt: 4">
    <input
      class="z-input z-form-small"
      type="text"
      placeholder="sm"
      aria-label="sm"
    />
  </div>

  <div class="mt" style="--mt: 4">
    <input
      class="z-input z-form-medium"
      type="text"
      placeholder="md"
      aria-label="md"
    />
  </div>

  <div class="mt" style="--mt: 4">
    <input
      class="z-input z-form-large"
      type="text"
      placeholder="lg"
      aria-label="lg"
    />
  </div>
</form>
```

### Width modifiers

You can use utility classes alongside form classes and the it will follow its width.

```html
<div class="space-y" style="--space-y: 4">
  <div class="w" style="--w: 40">
    <input class="z-input" type="text" placeholder="10rem" />
  </div>
  <div class="[w]" style="--w: 50%">
    <input class="z-input" type="text" placeholder="50%" />
  </div>
  <div class="w-full">
    <input class="z-input" type="text" placeholder="100%" />
  </div>
</div>
```

### Blank modifier

Add the `.z-form-blank` class to minimize the styling of form controls.

```html
<form>
  <input class="z-input z-form-blank" type="text" placeholder="Form blank" />
</form>
```

### Layout

Define labels and controls and apply a stacked layout to form elements. Layout modifiers can be added to any parent element like the `<fieldset>` element.

```html
<form class="z-form-stacked space-y" style="--space-y: 4">
  <div class="">
    <label class="z-form-label z-form-label-required" for="form-stacked-text">
      Text
    </label>
    <div class="z-form-controls">
      <input
        class="z-input"
        id="form-stacked-text"
        type="text"
        placeholder="Some text"
      />
    </div>
  </div>

  <div class="">
    <label class="z-form-label" for="form-stacked-select">Select</label>
    <div class="z-form-controls">
      <select class="z-select" id="form-stacked-select">
        <option>Option 01</option>
        <option>Option 02</option>
      </select>
    </div>
  </div>

  <div class="">
    <div class="z-form-label">Radio</div>
    <div class="z-form-controls">
      <label class="mr" style="--mr: 2">
        <input class="z-radio mr" style="--mr: 1" type="radio" name="radio1" />
        Option 01
      </label>
      <label>
        <input class="z-radio mr" style="--mr: 1" type="radio" name="radio1" />
        Option 02
      </label>
    </div>
  </div>
</form>
```

### Form and icons

You use an icon from the Icon component inside a form. Add the `.z-form-icon` class to a `<span>` element.

```html
<form class="space-y" style="--space-y: 4">
  <div class="">
    <div class="z-inline">
      <span class="z-form-icon">
        <z-icon icon="user"></z-icon>
      </span>
      <input class="z-input" type="text" aria-label="Not clickable icon" />
    </div>
  </div>

  <div class="">
    <div class="z-inline">
      <span class="z-form-icon z-form-icon-flip">
        <z-icon icon="user"></z-icon>
      </span>
      <input class="z-input" type="text" aria-label="Not clickable icon" />
    </div>
  </div>
</form>
```

```html
<form class="space-y" style="--space-y: 4">
  <div class="">
    <div class="z-inline">
      <a class="z-form-icon" href="#">
        <z-icon icon="file-pen-line"></z-icon>
      </a>
      <input class="z-input" type="text" aria-label="Clickable icon" />
    </div>
  </div>

  <div class="">
    <div class="z-inline">
      <a class="z-form-icon z-form-icon-flip" href="#">
        <z-icon icon="link"></z-icon>
      </a>
      <input class="z-input" type="text" aria-label="Clickable icon" />
    </div>
  </div>
</form>
```

### Help block

Form text can be created using `.z-form-help` and should be explicitly associated with the form control it relates to using the `aria-describedby` attribute. This will ensure that assistive technologies—such as screen readers—will announce this form text when the user focuses or enters the control.

```html
<div class="space-y" style="--space-y: 2">
  <label for="name" class="z-form-label">Name</label>
  <input
    type="text"
    id="name"
    class="z-input"
    aria-describedby="name-help-block"
    placeholder="Name"
  />
  <div class="z-form-help" id="name-help-block">
    This is your public display name. It can be your real name or a pseudonym.
    You can only change this once every 30 days.
  </div>
</div>
```

### Toggle Switch

Use the following toggle switch component to ask for a yes or no type of input from your users without the use of JavaScript. You can also add the the `.z-toggle-switch-danger` modifier to apply a danger style.

```html
<div class="display-flex items-center space-x" style="--space-x: 2">
  <input
    class="z-toggle-switch z-toggle-switch-primary"
    id="toggle-switch"
    type="checkbox"
  />
  <label class="z-form-label" for="toggle-switch">Toggle me</label>
</div>

<div class="mt display-flex items-center space-x" style="--mt: 4; --space-x: 2">
  <input
    class="z-toggle-switch z-toggle-switch-primary"
    checked
    id="toggle-checked"
    type="checkbox"
  />
  <label class="z-form-label" for="toggle-checked">Checked toggle</label>
</div>

<div class="mt display-flex items-center space-x" style="--mt: 4; --space-x: 2">
  <input
    class="z-toggle-switch z-toggle-switch-primary"
    disabled
    id="toggle-disabled"
    type="checkbox"
  />
  <label class="z-form-label" for="toggle-disabled">Disabled toggle</label>
</div>

<div class="mt display-flex items-center space-x" style="--mt: 4; --space-x: 2">
  <input
    class="z-toggle-switch z-toggle-switch-primary"
    checked
    disabled
    id="toggle-disabled-checked"
    type="checkbox"
  />
  <label class="z-form-label" for="toggle-disabled-checked"
    >Disabled checked toggle</label
  >
</div>

<div class="mt display-flex items-center space-x" style="--mt: 4; --space-x: 2">
  <input
    class="z-toggle-switch z-toggle-switch-danger"
    checked
    id="toggle-checked"
    type="checkbox"
  />
  <label class="z-form-label" for="toggle-checked">Danger</label>
</div>
```

### Radio card

Radio card provides styled selectable card labels for radio button groups.

```html
<fieldset class="z-fieldset" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; border: 0; padding: 0;">
  <label class="z-radio-card">
    <div class="z-radio-card-control">
      <input type="radio" class="z-radio" name="story-type" value="one-shot" checked />
    </div>
    <div class="z-radio-card-body">
      <div class="z-radio-card-label">One-shot</div>
      <div class="z-radio-card-description">A single, complete story</div>
    </div>
  </label>
  <label class="z-radio-card">
    <div class="z-radio-card-control">
      <input type="radio" class="z-radio" name="story-type" value="series" />
    </div>
    <div class="z-radio-card-body">
      <div class="z-radio-card-label">Series</div>
      <div class="z-radio-card-description">Written chapter by chapter</div>
    </div>
  </label>
</fieldset>
```

```html
<div style="display: grid; gap: 0.5rem;">
  <label class="z-radio-card z-form-xsmall">
    <div class="z-radio-card-control">
      <input type="radio" class="z-radio" name="size-demo" value="xsmall" checked />
    </div>
    <div class="z-radio-card-body">
      <div class="z-radio-card-label">Extra small</div>
      <div class="z-radio-card-description">Compact card</div>
    </div>
  </label>
  <label class="z-radio-card z-form-large">
    <div class="z-radio-card-control">
      <input type="radio" class="z-radio" name="size-demo" value="large" />
    </div>
    <div class="z-radio-card-body">
      <div class="z-radio-card-label">Large</div>
      <div class="z-radio-card-description">Spacious card</div>
    </div>
  </label>
</div>
```

```html
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
  <label class="z-radio-card z-form-danger">
    <div class="z-radio-card-control">
      <input type="radio" class="z-radio" name="danger-demo" value="one-shot" checked />
    </div>
    <div class="z-radio-card-body">
      <div class="z-radio-card-label">One-shot</div>
      <div class="z-radio-card-description">A single, complete story</div>
    </div>
  </label>
  <label class="z-radio-card z-form-danger">
    <div class="z-radio-card-control">
      <input type="radio" class="z-radio" name="danger-demo" value="series" />
    </div>
    <div class="z-radio-card-body">
      <div class="z-radio-card-label">Series</div>
      <div class="z-radio-card-description">Written chapter by chapter</div>
    </div>
  </label>
</div>
```

```html
<label class="z-radio-card">
  <div class="z-radio-card-control">
    <input type="radio" class="z-radio" name="story-type" value="series" disabled />
  </div>
  <div class="z-radio-card-body">
    <div class="z-radio-card-label">Series</div>
    <div class="z-radio-card-description">Written chapter by chapter</div>
  </div>
</label>
```

```html
<label class="z-radio-card">
  <div class="z-radio-card-control">
    <input type="radio" class="z-radio" name="disabled-demo" value="series" disabled />
  </div>
  <div class="z-radio-card-body">
    <div class="z-radio-card-label">Series</div>
    <div class="z-radio-card-description">Written chapter by chapter</div>
  </div>
</label>
```

### Toggle field

Toggle field pairs labels, descriptions, and controls inside clickable bordered rows.

```html
<label class="z-toggle-field">
  <div class="z-toggle-field-body">
    <div class="z-toggle-field-label" id="published-label">Publish now</div>
    <div class="z-toggle-field-description" id="published-help">
      Make your page live and accessible to everyone.
    </div>
  </div>
  <div class="z-toggle-field-control">
    <input type="hidden" name="published" value="0" />
    <input
      class="z-toggle-switch z-toggle-switch-primary"
      name="published"
      type="checkbox"
      value="1"
      role="switch"
      aria-labelledby="published-label"
      aria-describedby="published-help"
      checked
    />
  </div>
</label>
```

```html
<label class="z-toggle-field">
  <div class="z-toggle-field-body">
    <div class="z-toggle-field-label" id="published-label">Publish now</div>
    <div class="z-toggle-field-description" id="published-help">
      Make your page live and accessible to everyone.
    </div>
  </div>
  <div class="z-toggle-field-control">
    <input type="hidden" name="published" value="0" />
    <input
      class="z-toggle-switch z-toggle-switch-primary"
      name="published"
      type="checkbox"
      value="1"
      role="switch"
      aria-labelledby="published-label"
      aria-describedby="published-help"
      checked
    />
  </div>
</label>
```

```html
<label class="z-toggle-field">
  <div class="z-toggle-field-body">
    <div class="z-toggle-field-label" id="featured-label">Featured</div>
  </div>
  <div class="z-toggle-field-control">
    <input
      class="z-toggle-switch z-toggle-switch-primary"
      type="checkbox"
      role="switch"
      aria-labelledby="featured-label"
    />
  </div>
</label>
```

```html
<label class="z-toggle-field">
  <div class="z-toggle-field-body">
    <div class="z-toggle-field-label" id="featured-label">Featured</div>
  </div>
  <div class="z-toggle-field-control">
    <input
      class="z-toggle-switch z-toggle-switch-primary"
      type="checkbox"
      role="switch"
      aria-labelledby="featured-label"
    />
  </div>
</label>
```

```html
<label class="z-toggle-field">
  <div class="z-toggle-field-body">
    <div class="z-toggle-field-label" id="locked-label">Publish now</div>
    <div class="z-toggle-field-description">Publishing is locked for this page.</div>
  </div>
  <div class="z-toggle-field-control">
    <input
      class="z-toggle-switch z-toggle-switch-primary"
      type="checkbox"
      role="switch"
      aria-labelledby="locked-label"
      disabled
    />
  </div>
</label>
```

```html
<label class="z-toggle-field">
  <div class="z-toggle-field-body">
    <div class="z-toggle-field-label" id="locked-label">Publish now</div>
    <div class="z-toggle-field-description">Publishing is locked for this page.</div>
  </div>
  <div class="z-toggle-field-control">
    <input
      class="z-toggle-switch z-toggle-switch-primary"
      type="checkbox"
      role="switch"
      aria-labelledby="locked-label"
      disabled
    />
  </div>
</label>
```

## Reference inventories

- [CSS Variables (52)](https://next.0build.dev/docs/components/form/css-vars.md)
- [CSS Classes (35)](https://next.0build.dev/docs/components/form/css-classes.md)

## Notes

- These classes style native controls; the custom `z-select` dropdown and the `input-*` web components are separate components.
- Control sizes (`.z-form-xsmall` through `.z-form-large`) work by overriding the global `--z-interactive-*-multiplier` tokens, which recompute the input height and padding.
- Radio/checkbox marks, input radius and shadow, and the toggle-switch shadow are theme hooks (`--z-form-*-image`, `--z-form-input-radius`, `--z-form-input-shadow`, `--z-form-toggle-switch-shadow`) supplied outside this file.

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
