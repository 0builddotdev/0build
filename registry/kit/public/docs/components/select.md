# Select (`<z-select>`)

> Custom select with a searchable, keyboard-navigable listbox, optional multi-select, insertable options, and remote option insertion.

- **Kind:** hwc
- **Category:** inputs
- **Inherits:** `BaseSelectMixin`, `DropdownMixin`, `InputMixin`, `Hwc`, `Base`

## Examples

### Usage

The custom select component is a web component built from scratch to enhance the native `<select>` tag. To get started, simply use the `<z-select>` markup in your HTML code with one `<select data-fn="data-source" hidden></select>` tag as options reference.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <select data-fn="data-source" hidden>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>
```

### Capturing values

There are several ways to capture values from the `<z-select>` component. The simplest approach is to add a `name` attribute to the component.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
    name="option"
  >
    <select data-fn="data-source" hidden>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>
```

```html
<form id="my-form" method="POST" action="/submit">
  <button type="submit">Submit</button>
</form>

<z-select name="fruit" form="my-form">
  <select data-fn="data-source" hidden>
    <option value="apple">Apple</option>
  </select>
</z-select>
```

### Size modifiers

There are several size modifiers available. Just add one of the following classes to make the fake input smaller or larger.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2)">
  <z-select
    cls="button: z-input-fake z-form-xsmall justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <select data-fn="data-source" hidden>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>

<div
  class="mt [h]"
  style="--mt: 4; --h: calc(var(--z-global-font-size) * 2.25)"
>
  <z-select
    cls="button: z-input-fake z-form-small justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <select data-fn="data-source" hidden>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>

<div
  class="mt [h]"
  style="--mt: 4; --h: calc(var(--z-global-font-size) * 2.75)"
>
  <z-select
    cls="button: z-input-fake z-form-medium justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <select data-fn="data-source" hidden>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>

<div class="mt [h]" style="--mt: 4; --h: calc(var(--z-global-font-size) * 3)">
  <z-select
    cls="button: z-input-fake z-form-large justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <select data-fn="data-source" hidden>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>
```

### Adding header

To add a header to your custom select component, use the `<optgroup>` tag, which will be automatically converted into a dropdown header, providing a seamless developer experience.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
  >
    <select data-fn="data-source" hidden>
      <optgroup label="Letter A">
        <option value="apple">Apple</option>
        <option value="apricot">Apricot</option>
        <option value="avocado">Avocado</option>
        <option value="ackee">Ackee</option>
        <option value="asian_pear">Asian Pear</option>
        <option value="abiu">Abiu</option>
        <option value="ambarella">Ambarella</option>
      </optgroup>

      <optgroup label="Letter B">
        <option value="banana">Banana</option>
        <option value="blackberry">Blackberry</option>
        <option value="blueberry">Blueberry</option>
        <option value="boysenberry">Boysenberry</option>
        <option value="breadfruit">Breadfruit</option>
        <option value="bilberry">Bilberry</option>
        <option value="bael">Bael</option>
        <option value="black_sapote">Black Sapote</option>
      </optgroup>

      <optgroup label="Letter C">
        <option value="cherry">Cherry</option>
        <option value="coconut">Coconut</option>
        <option value="cranberry">Cranberry</option>
        <option value="cantaloupe">Cantaloupe</option>
        <option value="clementine">Clementine</option>
        <option value="cactus_pear">Cactus Pear</option>
        <option value="cherimoya">Cherimoya</option>
        <option value="cloudberry">Cloudberry</option>
        <option value="calamansi">Calamansi</option>
      </optgroup>

      <optgroup label="Letter D">
        <option value="date">Date</option>
        <option value="dragonfruit">Dragonfruit</option>
        <option value="durian">Durian</option>
        <option value="damson">Damson</option>
        <option value="dewberry">Dewberry</option>
        <option value="duku">Duku</option>
        <option value="dilly">Dilly</option>
      </optgroup>
    </select>
  </z-select>
</div>
```

### Selecting multiple values

To enable the selection of multiple values, simply add the `multiple` attribute to the `<z-select>` element. This will allow users to choose multiple options from the dropdown list.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
    multiple
  >
    <select data-fn="data-source" hidden>
      <option value="python">Python Programming Language</option>
      <option value="javascript">JavaScript Programming Language</option>
      <option value="html">HTML Markup Language</option>
      <option value="css">CSS Styling Language</option>
      <option value="ruby">Ruby Programming Language</option>
      <option value="java">Java Programming Language</option>
      <option value="swift">Swift Programming Language</option>
      <option value="go">Go Programming Language</option>
    </select>
  </z-select>
</div>
```

### Prepopulating values

There are two ways to prepopulate values from the `<z-select>` component. The simplest approach is to add a `selected` attribute to one or more of your `<option>` tags.

```html
<div class="space-y" style="--space-y: 2">
  <label class="z-form-label display-block">Select your planet</label>
  <div class="z-form-controls">
    <div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
      <z-select
        cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
        stl="dropdown: z-index\: 1020"
      >
        <select data-fn="data-source" hidden>
          <option>Mars</option>
          <option>Jupiter</option>
          <option>Saturn</option>
          <option selected>Earth</option>
        </select>
      </z-select>
    </div>
  </div>
</div>

<div class="mt space-y" style="--mt: 4; --space-y: 2">
  <label class="z-form-label display-block">Select your cars</label>
  <div class="z-form-controls">
    <div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
      <z-select
        cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
        stl="dropdown: z-index\: 1020"
        multiple
      >
        <select data-fn="data-source" hidden>
          <option selected>Mercedes-Benz</option>
          <option selected>Bentley</option>
          <option>Audi</option>
          <option selected>Porsche</option>
          <option selected>Lamborghini</option>
          <option>Ferrari</option>
        </select>
      </z-select>
    </div>
  </div>
</div>
```

```html
<div class="space-y" style="--space-y: 2">
  <label class="z-form-label display-block">Select your planet</label>
  <div class="z-form-controls">
    <div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
      <z-select
        cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
        stl="dropdown: z-index\: 1020"
        value="Earth"
      >
        <select data-fn="data-source" hidden>
          <option>Mars</option>
          <option>Jupiter</option>
          <option>Saturn</option>
          <option>Earth</option>
        </select>
      </z-select>
    </div>
  </div>
</div>

<div class="mt space-y" style="--mt: 4; --space-y: 2">
  <label class="z-form-label display-block">Select your cars</label>
  <div class="z-form-controls">
    <div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
      <z-select
        cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
        stl="dropdown: z-index\: 1020"
        multiple
        value="Mercedes-Benz,Bentley,Porsche,Lamborghini"
      >
        <select data-fn="data-source" hidden>
          <option>Mercedes-Benz</option>
          <option>Bentley</option>
          <option>Audi</option>
          <option>Porsche</option>
          <option>Lamborghini</option>
          <option>Ferrari</option>
        </select>
      </z-select>
    </div>
  </div>
</div>
```

### Disabling options

Similar to the native `<select>` tag, you can disable specific options in the custom select component by adding the `disabled` attribute to one or more of your `<option>` or `<optgroup>` tags. This allows you to prevent users from selecting certain options.

```html
<div class="space-y" style="--space-y: 2">
  <label class="z-form-label display-block">JavaScript Framework</label>
  <div class="z-form-controls">
    <div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
      <z-select
        cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
        stl="dropdown: z-index\: 1020"
      >
        <select data-fn="data-source" hidden>
          <option disabled>React</option>
          <option>Angular</option>
          <option>Astro</option>
          <option disabled>Ember.js</option>
          <option disabled>Backbone.js</option>
          <option disabled>jQuery</option>
          <option>Vue</option>
          <option>SvelteKit</option>
        </select>
      </z-select>
    </div>
  </div>
  <p class="z-form-help">Disabled options are library and not a framework.</p>
</div>

<div class="mt space-y" style="--mt: 4; --space-y: 2">
  <label class="z-form-label display-block">Select fruits</label>
  <div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
    <z-select
      cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
      stl="dropdown: z-index\: 1020"
      multiple
    >
      <select data-fn="data-source" hidden>
        <optgroup label="Letter A">
          <option value="apple">Apple</option>
          <option value="apricot">Apricot</option>
          <option value="avocado">Avocado</option>
          <option value="ackee">Ackee</option>
          <option value="asian_pear">Asian Pear</option>
          <option value="abiu">Abiu</option>
          <option value="ambarella">Ambarella</option>
        </optgroup>
        <optgroup label="Letter B" disabled>
          <option value="banana">Banana</option>
          <option value="blackberry">Blackberry</option>
          <option value="blueberry">Blueberry</option>
          <option value="boysenberry">Boysenberry</option>
          <option value="breadfruit">Breadfruit</option>
          <option value="bilberry">Bilberry</option>
          <option value="bael">Bael</option>
          <option value="black_sapote">Black Sapote</option>
        </optgroup>
        <optgroup label="Letter C">
          <option value="cherry">Cherry</option>
          <option value="coconut">Coconut</option>
          <option value="cranberry">Cranberry</option>
          <option value="cantaloupe">Cantaloupe</option>
          <option value="clementine">Clementine</option>
          <option value="cactus_pear">Cactus Pear</option>
          <option value="cherimoya">Cherimoya</option>
          <option value="cloudberry">Cloudberry</option>
          <option value="calamansi">Calamansi</option>
        </optgroup>
        <optgroup label="Letter D" disabled>
          <option value="date">Date</option>
          <option value="dragonfruit">Dragonfruit</option>
          <option value="durian">Durian</option>
          <option value="damson">Damson</option>
          <option value="dewberry">Dewberry</option>
          <option value="duku">Duku</option>
          <option value="dilly">Dilly</option>
        </optgroup>
      </select>
    </z-select>
  </div>
</div>
```

### Reactivity

By default, `<z-select>` is not reactive. Add `data-reactive` to `<select data-fn="data-source">` to watch option updates with `MutationObserver`.

```html
<z-select>
  <select data-fn="data-source" data-reactive hidden>
    <!-- -->
  </select>
</z-select>
```

### Searchable

To add a search box, simply add the `searchable` attribute. This will add an input field within the dropdown menu, enabling users to search for specific options.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
    placeholder="Select a country"
    searchable
  >
    <select data-fn="data-source" hidden>
      <option value="Argentina">Argentina</option>
      <option value="Australia">Australia</option>
      <option value="Brazil">Brazil</option>
      <option value="Canada">Canada</option>
      <option value="Egypt">Egypt</option>
      <option value="France">France</option>
      <option value="Germany">Germany</option>
      <option value="India">India</option>
      <option value="Japan">Japan</option>
      <option value="Mexico">Mexico</option>
      <option value="Nigeria">Nigeria</option>
      <option value="Philippines">Philippines</option>
      <option value="Spain">Spain</option>
      <option value="United Kingdom">United Kingdom</option>
      <option value="United States">United States</option>
    </select>
  </z-select>
</div>
```

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
    name="option"
    searchable
  >
    <select data-fn="data-source" hidden>
      <option data-keywords="apple, mango, lemon" value="option1">
        Option 1
      </option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
      <option value="option4">Option 4</option>
      <option value="option5">Option 5</option>
    </select>
  </z-select>
</div>
```

### Disable input

To prevent user input, add the `disabled` attribute to the `<z-select>` element. This will disable the custom select, making it impossible for users to enter or modify its value.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
    disabled
  >
    <select data-fn="data-source" hidden>
      <option value="apple">Apple</option>
      <option value="apricot">Apricot</option>
      <option value="avocado" selected>Avocado</option>
      <option value="ackee">Ackee</option>
      <option value="asian_pear">Asian Pear</option>
      <option value="abiu">Abiu</option>
      <option value="ambarella">Ambarella</option>
    </select>
  </z-select>
</div>
```

### Icon

Customize icons locally via `<template data-fn="icons">` (falling back to global `<template id="z-icons">` and built-in defaults).

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <template data-fn="icons">
      <svg
        data-key="chevrons-up-down"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </template>

    <select data-fn="data-source" hidden>
      <option data-icon="circle" value="option1">Option 1</option>
      <option data-icon="circle" value="option2">Option 2</option>
      <option data-icon="circle" value="option3">Option 3</option>
      <option data-icon="circle" value="option4">Option 4</option>
      <option data-icon="circle" value="option5">Option 5</option>
    </select>
  </z-select>
</div>
```

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select
    cls="button: z-input-fake justify-between w-full; dropdown: z-dropdown w-full"
    stl="dropdown: z-index\: 1020"
  >
    <template data-fn="icons">
      <svg
        data-key="chevrons-up-down"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
      <svg
        data-key="circle"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
      </svg>
    </template>
    <select data-fn="data-source" hidden>
      <option data-icon="circle" value="option1">Option 1</option>
      <option data-icon="circle" value="option2">Option 2</option>
      <option data-icon="circle" value="option3">Option 3</option>
      <option data-icon="circle" value="option4">Option 4</option>
      <option data-icon="circle" value="option5">Option 5</option>
    </select>
  </z-select>
</div>
```

### Error state

To indicate an error state in the form, simply add the `.z-form-danger` class to the `cls` attribute. This will apply a "danger" state to the component, providing visual feedback to the user.

```html
<div class="space-y" style="--space-y: 2">
  <label
    class="z-form-label color display-block"
    style="--color: var(--z-danger)"
  >
    Select an option
  </label>
  <div
    class="z-form-controls [h]"
    style="--h: calc(var(--z-global-font-size) * 2.5)"
  >
    <z-select
      cls="button: z-input-fake z-form-danger justify-between w-full; dropdown: z-dropdown w-full"
      stl="dropdown: z-index\: 1020"
    >
      <select data-fn="data-source" hidden>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
        <option value="option4">Option 4</option>
        <option value="option5">Option 5</option>
      </select>
    </z-select>
  </div>
  <p class="z-form-help color" style="--color: var(--z-danger)">
    This field is required.
  </p>
</div>
```

### Preventing layout shift

When loading Web Components, a brief delay may cause a flash of unstyled content. To mitigate this issue, consider setting a predefined height on the parent element to prevent layout shift and ensure a smooth user experience.

```html
<div class="[h]" style="--h: calc(var(--z-global-font-size) * 2.5)">
  <z-select>
    <!-- ... -->
  </z-select>
</div>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `searchable` | `boolean` | `false` | — | Shows a search field that filters options by text, value, and keywords. |
| `insertable` | `boolean` | `false` | — | Allows inserting the current search term as a new option (forces `searchable`); with `send-url` the term is sent to the server first. |
| `send-headers` | `string` | `''` | — | JSON object of request headers for the insert request (defaults to `Content-Type: application/json`). |
| `send-url` | `string` | `''` | — | Endpoint that receives `{ term }` when inserting; the JSON response must be an option item, otherwise a local option is created from the term. |
| `send-method` | `string` | `'POST'` | — | HTTP method for the insert request (default `POST`). |
| `multiple` | `boolean` | `false` | — | Allows selecting several options; the value submits as `name[]`. |
| `icon` | `string` | `''` | — | Icon key for the trigger affordance; defaults to the built-in `chevrons-up-down` icon. |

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

Default `cls` target: `button`. Default `stl` target: `button`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `button` | — | ✓ | ✓ | The combobox trigger button. |
| `button-text` | — | ✓ | ✓ | Text span inside the trigger showing the selection. |
| `divider` | `z-hr` | ✓ | ✓ | Divider between option groups (default `z-hr`). |
| `dropdown` | `z-select-dropdown` | ✓ | ✓ | The floating dropdown panel (default `z-select-dropdown`). |
| `host-inner` | `z-position-relative` | ✓ | ✓ | Rendered root wrapper (default `z-position-relative`). |
| `icon` | — | ✓ | ✓ | Trigger affordance icon slot. |
| `item` | — | ✓ | — | One option row. |
| `item-active` | `z-active` | ✓ | — | Class applied to the focused/selected option (default `z-active`). |
| `item-check` | — | ✓ | — | Selection check indicator. |
| `item-disabled` | `z-disabled` | ✓ | — | Class applied to disabled options (default `z-disabled`). |
| `item-header` | `z-nav-header` | ✓ | ✓ | Group header row (default `z-nav-header`). |
| `item-icon` | `z-custom-select-item-icon` | ✓ | — | Option icon slot (default `z-custom-select-item-icon`). |
| `item-link` | — | ✓ | — | Clickable link/button inside an option row. |
| `item-subtitle` | — | ✓ | — | Secondary option text. |
| `item-text` | `z-custom-select-item-text` | ✓ | — | Option label text (default `z-custom-select-item-text`). |
| `item-wrapper` | `z-custom-select-item-wrapper` | ✓ | — | Inner wrapper of an option row (default `z-custom-select-item-wrapper`). |
| `list` | `z-nav z-dropdown-nav z-overflow-auto z-custom-select-list` | ✓ | ✓ | The option listbox (default `z-nav z-dropdown-nav z-overflow-auto z-custom-select-list`). |
| `search` | `z-custom-select-search` | ✓ | — | Search field wrapper (default `z-custom-select-search`). |
| `search-icon` | — | ✓ | — | Icon inside the search field. |
| `search-input` | — | ✓ | — | The search text input. |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-custom-select-item-check-margin` | `0.5rem` | `.z-custom-select-item-check` | `margin-inline-start` | Margin of the selection check. |
| `--z-custom-select-item-icon-margin` | `0.5rem` | `.z-custom-select-item-icon` | `margin-inline-end` | Margin of option icons. |
| `--z-custom-select-list-max-height` | `10rem` | `.z-custom-select-list` | `max-height` | Maximum height of the scrollable option list. |
| `--z-custom-select-search-icon-margin` | `0.5rem` | `.z-custom-select-search` | `margin-inline-end` | Margin of the search icon. |
| `--z-custom-select-search-icon-opacity` | `0.5` | `.z-custom-select-search` | `opacity` | Opacity of the search icon. |
| `--z-custom-select-search-input-padding` | `0.75rem 0` | `.z-custom-select-search` | `padding` | Padding of the search input. |
| `--z-custom-select-search-padding` | `0 0.75rem` | `.z-custom-select-search` | `padding` | Padding of the search field wrapper. |

## i18n Keys

| Key | Default | Description |
| --- | --- | --- |
| `button-label` | `Select an option` | Accessible label of the trigger button. |
| `insert` | `Insert` | Label of the insert-option action. |
| `list-label` | `Options` | Accessible label of the option listbox. |
| `search-placeholder` | `Search` | Placeholder and accessible label of the search input. |
| `selection-count` | `{n} options selected` | Trigger text template for multi-select with `{n}` placeholder. |

## Icon Keys

| Key | Used in | Description |
| --- | --- | --- |
| `check` | `item-check` | Marks selected options. |
| `chevrons-up-down` | `icon` | Default trigger affordance. |
| `search` | `search-icon` | Search field icon. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-select:input` | — | `{ value: string \| string[] }` | Fires when the selection changes; `detail.value` carries the new value as a string or string array. |
| `z-select:search` | — | `{ value: string }` | Fires when the search term changes; `detail.value` carries the current term. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-host-inner` | — | `descendant` | `config` | Marks the rendered inner wrapper so `force-prevent-rerender` can adopt server-rendered DOM without re-rendering. |
| `data-index` | — | `descendant` | `marker` | Set by the component on option rows to their global index. |
| `data-key` | — | `descendant` | `marker` | Set by the component on option rows to their option key. |
| `data-part` | `dropdown` | `descendant` | `marker` | Marks the dropdown panel in adopted server-rendered DOM (`data-part="dropdown"`). |
| `data-reactive` | — | `descendant` | `config` | Opts the marked child (config script, data source, icons, or template) into live re-parsing when its DOM mutates. |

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
      | `data-description` | — | `string` | Secondary text shown under the option label. |
      | `data-gid` | — | `string` | Group id stored in the option's parsed data. |
      | `data-icon` | — | `string` | Icon key rendered beside the option label, resolved from the icon repository. |

  - `<option>` — One ungrouped option entry.

    | Attribute | Required | Type | Description |
    | --- | --- | --- | --- |
    | `value` | — | `string` | Value carried by this option in the parsed data. |
    | `disabled` | — | `boolean` | Makes the option non-selectable. |
    | `selected` | — | `boolean` | Marks the option as initially selected. |
    | `data-keywords` | — | `comma-separated string` | Extra search terms, comma-separated. |
    | `data-description` | — | `string` | Secondary text shown under the option label. |
    | `data-gid` | — | `string` | Group id stored in the option's parsed data. |
    | `data-icon` | — | `string` | Icon key rendered beside the option label, resolved from the icon repository. |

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
| `.z-custom-select-item-check` | `element` | `.z-custom-select` | Selection check indicator. |
| `.z-custom-select-item-icon` | `state` | `.z-custom-select` | Option icon slot. |
| `.z-custom-select-item-text` | `state` | `.z-custom-select` | Option label text. |
| `.z-custom-select-item-wrapper` | `state` | `.z-custom-select` | Inner layout of an option row. |
| `.z-custom-select-list` | `element` | `.z-custom-select` | The scrollable option list. |
| `.z-custom-select-search` | `state` | `.z-custom-select` | Search field wrapper at the top of the dropdown. |

## Keyboard

| Keys | Action | When |
| --- | --- | --- |
| `ArrowDown` / `ArrowUp` / `Home` / `End` | Move the focused option; Enter/Space selects it. | The dropdown is open. |
| `Escape` | Closes the dropdown. | — |

## Accessibility

| Part | Attributes | Description |
| --- | --- | --- |
| `button` | `aria-controls="${listboxId}"`, `aria-expanded="${this.$open}"`, `aria-haspopup="listbox"`, `aria-label="${this.getI18nText('button-label', this.defaultI18n)}"`, `role="combobox"` | Combobox trigger: `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`, labeled by `button-label`. |
| `button-text` | — | Selection text; no ARIA attributes. |
| `divider` | — | Group divider; no ARIA attributes. |
| `dropdown` | `aria-label="${this.getI18nText('button-label', this.defaultI18n)}"`, `role="dialog"` | Dropdown panel: `role="dialog"` labeled by `button-label`. |
| `host-inner` | — | Root wrapper; no ARIA attributes. |
| `icon` | — | Trigger icon; no ARIA attributes. |
| `item` | `aria-disabled="${item.disabled ? 'true' : 'false'}"`, `aria-selected="${globalIndex === this.$focused ? 'true' : 'false'}"`, `role="option"` | Option row: `role="option"`, `aria-selected` for the focused option, `aria-disabled` for disabled options. |
| `item-check` | — | Selection check; no ARIA attributes. |
| `item-header` | `role="presentation"` | Group header: `role="presentation"`. |
| `item-icon` | — | Option icon; no ARIA attributes. |
| `item-link` | `aria-label="${item.text}"` | Option link labeled by the option text. |
| `item-subtitle` | — | Option subtitle; no ARIA attributes. |
| `item-text` | — | Option label; no ARIA attributes. |
| `item-wrapper` | — | Option row wrapper; no ARIA attributes. |
| `list` | `aria-label="${this.getI18nText('list-label', this.defaultI18n)}"`, `aria-multiselectable="${this.multiple}"`, `role="listbox"` | Option list: `role="listbox"` labeled by `list-label`, `aria-multiselectable` reflects `multiple`. |
| `search` | `role="search"` | Search region: `role="search"`. |
| `search-icon` | — | Search icon; no ARIA attributes. |
| `search-input` | `aria-label="${this.getI18nText('search-placeholder', this.defaultI18n)}"`, `role="searchbox"` | Search input: `role="searchbox"` labeled by `search-placeholder`. |

> Options come from the hidden `data-source` select (grouped optgroups supported); the trigger is a combobox pointing at the listbox.

> Search matches option text, value, and `data-keywords`.

## Notes

- The dropdown teleports and positions with Floating UI; `floating` tunes offset/shift.
- Insert flow: with `send-url`, the term is POSTed and the response must validate as an option item; on any failure a local option is created from the term.

## Guides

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

- [Tag Input](https://next.0build.dev/docs/components/input-tag.md)
- [Command](https://next.0build.dev/docs/components/command.md)
