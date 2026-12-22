# Scroll (`<z-scroll>`)

> Scroll area with a custom overlay scrollbar that looks the same on every OS and browser, while the content keeps native scrolling.

- **Kind:** controller
- **Category:** layout
- **Inherits:** `Controller`, `Base`

## Examples

### Usage

Wrap the content in an element with `data-scroll-viewport` inside `<z-scroll>`, and give `<z-scroll>` a `height` or `max-height`. The viewport scrolls natively; the component only draws the scrollbar, so it looks the same on every OS and browser.

By default the bar shows while you scroll or hover the area, then fades out. It takes no space, so the content never shifts.

```html
<z-scroll
  class="z-rounded border-w border/o"
  style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); height: 14rem"
>
  <div data-scroll-viewport>
    <ul class="space-y p" style="--space-y: 2; --p: 3">
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 1
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 2
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 3
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 4
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 5
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 6
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 7
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 8
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 9
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 10
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 11
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 12
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 13
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 14
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 15
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 16
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 17
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 18
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 19
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 20
      </li>
    </ul>
  </div>
</z-scroll>
```

### Visibility

The `visibility` attribute sets when the bar shows.

### Always visible

`always` shows the bar whenever the content overflows.

```html
<z-scroll
  visibility="always"
  class="z-rounded border-w border/o"
  style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); height: 14rem"
>
  <div data-scroll-viewport>
    <ul class="space-y p" style="--space-y: 2; --p: 3">
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 1
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 2
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 3
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 4
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 5
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 6
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 7
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 8
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 9
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 10
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 11
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 12
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 13
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 14
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 15
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 16
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 17
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 18
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 19
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 20
      </li>
    </ul>
  </div>
</z-scroll>
```

### Hidden

`never` hides the bar. The area still scrolls with the wheel, touch, and keyboard.

```html
<z-scroll
  visibility="never"
  class="z-rounded border-w border/o"
  style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); height: 14rem"
>
  <div data-scroll-viewport tabindex="0">
    <ul class="space-y p" style="--space-y: 2; --p: 3">
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 1
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 2
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 3
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 4
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 5
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 6
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 7
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 8
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 9
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 10
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 11
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 12
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 13
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 14
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 15
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 16
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 17
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 18
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 19
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 20
      </li>
    </ul>
  </div>
</z-scroll>
```

### Both axes

Content wider than the area gets a horizontal bar too. Each axis only gets a bar when it overflows.

```html
<z-scroll
  class="z-rounded border-w border/o"
  style="--border-w: 1px; --border: var(--z-border); --border-o: var(--z-border-o); height: 14rem"
>
  <div data-scroll-viewport>
    <table class="z-table" style="min-width: 48rem">
      <tr>
        <td>R1 C1</td>
        <td>R1 C2</td>
        <td>R1 C3</td>
        <td>R1 C4</td>
        <td>R1 C5</td>
        <td>R1 C6</td>
        <td>R1 C7</td>
        <td>R1 C8</td>
      </tr>
      <tr>
        <td>R2 C1</td>
        <td>R2 C2</td>
        <td>R2 C3</td>
        <td>R2 C4</td>
        <td>R2 C5</td>
        <td>R2 C6</td>
        <td>R2 C7</td>
        <td>R2 C8</td>
      </tr>
      <tr>
        <td>R3 C1</td>
        <td>R3 C2</td>
        <td>R3 C3</td>
        <td>R3 C4</td>
        <td>R3 C5</td>
        <td>R3 C6</td>
        <td>R3 C7</td>
        <td>R3 C8</td>
      </tr>
      <tr>
        <td>R4 C1</td>
        <td>R4 C2</td>
        <td>R4 C3</td>
        <td>R4 C4</td>
        <td>R4 C5</td>
        <td>R4 C6</td>
        <td>R4 C7</td>
        <td>R4 C8</td>
      </tr>
      <tr>
        <td>R5 C1</td>
        <td>R5 C2</td>
        <td>R5 C3</td>
        <td>R5 C4</td>
        <td>R5 C5</td>
        <td>R5 C6</td>
        <td>R5 C7</td>
        <td>R5 C8</td>
      </tr>
      <tr>
        <td>R6 C1</td>
        <td>R6 C2</td>
        <td>R6 C3</td>
        <td>R6 C4</td>
        <td>R6 C5</td>
        <td>R6 C6</td>
        <td>R6 C7</td>
        <td>R6 C8</td>
      </tr>
      <tr>
        <td>R7 C1</td>
        <td>R7 C2</td>
        <td>R7 C3</td>
        <td>R7 C4</td>
        <td>R7 C5</td>
        <td>R7 C6</td>
        <td>R7 C7</td>
        <td>R7 C8</td>
      </tr>
      <tr>
        <td>R8 C1</td>
        <td>R8 C2</td>
        <td>R8 C3</td>
        <td>R8 C4</td>
        <td>R8 C5</td>
        <td>R8 C6</td>
        <td>R8 C7</td>
        <td>R8 C8</td>
      </tr>
      <tr>
        <td>R9 C1</td>
        <td>R9 C2</td>
        <td>R9 C3</td>
        <td>R9 C4</td>
        <td>R9 C5</td>
        <td>R9 C6</td>
        <td>R9 C7</td>
        <td>R9 C8</td>
      </tr>
      <tr>
        <td>R10 C1</td>
        <td>R10 C2</td>
        <td>R10 C3</td>
        <td>R10 C4</td>
        <td>R10 C5</td>
        <td>R10 C6</td>
        <td>R10 C7</td>
        <td>R10 C8</td>
      </tr>
      <tr>
        <td>R11 C1</td>
        <td>R11 C2</td>
        <td>R11 C3</td>
        <td>R11 C4</td>
        <td>R11 C5</td>
        <td>R11 C6</td>
        <td>R11 C7</td>
        <td>R11 C8</td>
      </tr>
      <tr>
        <td>R12 C1</td>
        <td>R12 C2</td>
        <td>R12 C3</td>
        <td>R12 C4</td>
        <td>R12 C5</td>
        <td>R12 C6</td>
        <td>R12 C7</td>
        <td>R12 C8</td>
      </tr>
      <tr>
        <td>R13 C1</td>
        <td>R13 C2</td>
        <td>R13 C3</td>
        <td>R13 C4</td>
        <td>R13 C5</td>
        <td>R13 C6</td>
        <td>R13 C7</td>
        <td>R13 C8</td>
      </tr>
      <tr>
        <td>R14 C1</td>
        <td>R14 C2</td>
        <td>R14 C3</td>
        <td>R14 C4</td>
        <td>R14 C5</td>
        <td>R14 C6</td>
        <td>R14 C7</td>
        <td>R14 C8</td>
      </tr>
      <tr>
        <td>R15 C1</td>
        <td>R15 C2</td>
        <td>R15 C3</td>
        <td>R15 C4</td>
        <td>R15 C5</td>
        <td>R15 C6</td>
        <td>R15 C7</td>
        <td>R15 C8</td>
      </tr>
    </table>
  </div>
</z-scroll>
```

### Max height

With `max-height` instead of `height`, the area grows with its content until it reaches the limit, then scrolls.

```html
<z-scroll
  class="z-rounded border-w border/o"
  style="
    --border-w: 1px;
    --border: var(--z-border);
    --border-o: var(--z-border-o);
    max-height: 10rem;
  "
>
  <div data-scroll-viewport>
    <ul class="space-y p" style="--space-y: 2; --p: 3">
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 1
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 2
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 3
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 4
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 5
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 6
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 7
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 8
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 9
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 10
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 11
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 12
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 13
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 14
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 15
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 16
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 17
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 18
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 19
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 20
      </li>
    </ul>
  </div>
</z-scroll>
```

### Styling

Set the `--z-scroll-*` variables on `<z-scroll>` to change the bar: thickness at rest and on hover, distance from the edge, thumb color and opacity, and the fade duration.

```html
<z-scroll
  visibility="always"
  class="z-rounded border-w border/o"
  style="
    --border-w: 1px;
    --border: var(--z-border);
    --border-o: var(--z-border-o);
    height: 14rem;
    --z-scroll-size: 0.5rem;
    --z-scroll-size-hover: 0.75rem;
    --z-scroll-thumb-bg: var(--z-primary);
    --z-scroll-thumb-bg-o: 60%;
    --z-scroll-thumb-hover-bg-o: 80%;
  "
>
  <div data-scroll-viewport>
    <ul class="space-y p" style="--space-y: 2; --p: 3">
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 1
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 2
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 3
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 4
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 5
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 6
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 7
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 8
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 9
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 10
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 11
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 12
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 13
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 14
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 15
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 16
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 17
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 18
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 19
      </li>
      <li
        class="pb border-b border/o"
        style="--pb: 2; --border: var(--z-border); --border-o: var(--z-border-o)"
      >
        Item 20
      </li>
    </ul>
  </div>
</z-scroll>
```

## Attributes

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `visibility` | `ScrollbarVisibility` | `'auto'` | — | When the bar shows: `auto` (default; while scrolling or hovered, then fades), `always`, or `never` (no bar; scrolling still works). |
| `idle-delay` | `number` | `1000` | — | Milliseconds after the last scroll before the bar fades in `auto` mode (default 1000). |

### Inherited from `Base`

| Attribute | Type | Default | From | Description |
| --- | --- | --- | --- | --- |
| `cls` | `string` | `''` | `Base` | Adds classes to named parts as `key: classes` pairs; a plain string targets the default part. |
| `stl` | `string` | `''` | `Base` | Adds inline styles to named parts as `key: styles` pairs; a plain string targets the default part. |

## Styling Parts (`cls` / `stl`)

Default `cls` target: `default`. Default `stl` target: `host-inner`.

| Key | Default class | cls | stl | Description |
| --- | --- | --- | --- | --- |
| `default` | `z-scroll` | ✓ | — | Class on the `<z-scroll>` element itself (default `z-scroll`); the default `cls` target. |
| `thumb` | `z-scroll-thumb` | ✓ | — | Class on each thumb (default `z-scroll-thumb`). |
| `track` | `z-scroll-track` | ✓ | — | Class on both injected tracks (default `z-scroll-track`). |
| `track-x` | `z-scroll-track-x` | ✓ | — | Class on the horizontal track (default `z-scroll-track-x`). |
| `track-y` | `z-scroll-track-y` | ✓ | — | Class on the vertical track (default `z-scroll-track-y`). |

## CSS Variables

| Variable | Default | Scope | Affects | Description |
| --- | --- | --- | --- | --- |
| `--z-scroll-fade-duration` | `200ms` | `.z-scroll` | `transition`, `transition-duration` | Duration of the fade and widen transitions. |
| `--z-scroll-offset` | `0.125rem` | `.z-scroll` | `inset-block`, `inset-block-end`, `inset-inline`, `inset-inline-end` | Gap between the track and the edge of the scroll area. |
| `--z-scroll-radius` | `9999px` | `.z-scroll` | `border-radius` | Corner radius of tracks and thumbs. |
| `--z-scroll-size` | `0.375rem` | `.z-scroll` | `height`, `width` | Track thickness at rest. |
| `--z-scroll-size-hover` | `0.625rem` | `.z-scroll` | `height`, `inset-block-end`, `inset-inline-end`, `width` | Track thickness while hovered or dragged. |
| `--z-scroll-thumb-bg` | `var(--z-bg-f)` | `.z-scroll` | `background-color` | Thumb base color, mixed with transparency using `--z-scroll-thumb-bg-o`. |
| `--z-scroll-thumb-bg-o` | `30%` | `.z-scroll` | `background-color` | Thumb opacity percentage at rest. |
| `--z-scroll-thumb-hover-bg-o` | `50%` | `.z-scroll` | `background-color` | Thumb opacity percentage while its track is hovered or dragged. |
| `--z-scroll-thumb-min-size` | `2rem` | `.z-scroll` | `min-height`, `min-width` | Smallest thumb length, so very long content keeps a grabbable thumb. |
| `--z-scroll-track-bg` | `var(--z-muted)` | `.z-scroll` | `background-color` | Track background base color (shown on hover or drag), mixed with transparency using `--z-scroll-track-bg-o`. |
| `--z-scroll-track-bg-o` | `var(--z-muted-o)` | `.z-scroll` | `background-color` | Track background opacity percentage. |

## Events

| Event | Cancelable | Detail | Description |
| --- | --- | --- | --- |
| `z-scroll:mount` | — | `Record<string, unknown>` | Fires when deferred template content is mounted into the container. |

## Methods

| Method | Params | Returns | Description |
| --- | --- | --- | --- |
| `measure()` | — | `void` | Re-measures sizes. Content and viewport resizes are detected automatically; call this only after layout changes the component can't observe. |
| `refresh()` | — | `void` | Re-reads the viewport and rebuilds the bars, for example after replacing the viewport element. |

## Data Hooks

| Attribute | Values | Applies to | Role | Description |
| --- | --- | --- | --- | --- |
| `data-fn` | `template` | `descendant` | `config` | Marks a deferred `<template>` child whose content is mounted into the container on demand. |

## CSS Classes

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-scroll` | `root` | `z-scroll` | Root: positioned, clips overflow, and lets the viewport fill its height or max-height. |
| `.z-scroll-thumb` | `state` | `.z-scroll` | The draggable thumb inside a track. |
| `.z-scroll-track` | `state` | `.z-scroll` | A scrollbar track (injected, decorative). |
| `.z-scroll-track-x` | `state` | `.z-scroll` | The horizontal track. |
| `.z-scroll-track-y` | `state` | `.z-scroll` | The vertical track. |

## Accessibility

> The viewport scrolls natively, so keyboard scrolling, screen readers, and find-in-page work as usual.

> The injected tracks are decorative (`aria-hidden="true"`). Make the viewport focusable (`tabindex="0"`) if keyboard users need to scroll content that has nothing focusable inside.

## Notes

- Markup: `<z-scroll>` must have a direct child with `data-scroll-viewport`; that child is what scrolls. Set `height` or `max-height` on `<z-scroll>`.
- The native scrollbar is hidden only once the component is ready, so before the script runs the area still scrolls with the native bar.
- Only axes that overflow get a bar. Both axes and right-to-left layouts are supported.
- Dragging the thumb scrolls proportionally, clicking the track scrolls one page, and the wheel over the bar scrolls the area.
- The bars are overlays: they take no layout space, so the content does not shift or narrow.
- State attributes on `<z-scroll>` for styling: `data-overflow-x`, `data-overflow-y`, `data-scrolling` (while scrolling), `data-dragging` (`x` or `y`), `data-visibility`, and `data-scroll-ready`.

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

- [Sticky](https://0build.dev/docs/components/sticky.md)
- [Scrollspy](https://0build.dev/docs/components/scrollspy.md)
