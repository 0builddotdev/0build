# Gradients

> Linear, radial, and conic CSS gradients using 0build gradient utilities, custom properties, and color stops.

## Adding a linear gradient

Use the `linear` utility together with a direction modifier like `linear-to-r`, `linear-to-t`, or `linear-to-bl`, and the color stop utilities, to add a linear gradient to an element. Use the `--linear` custom property to set a custom angle and interpolation mode (e.g., `65deg in oklab`):

```html
<div
  class="h rounded-lg linear linear-to-r from to"
  style="
    --h: 14;
    --from: var(--color-cyan-500);
    --to: var(--color-blue-500);
  "
></div>
<div
  class="h rounded-lg linear linear-to-t from to"
  style="
    --h: 14;
    --from: var(--color-sky-500);
    --to: var(--color-indigo-500);
  "
></div>
<div
  class="h rounded-lg linear linear-to-bl from to"
  style="
    --h: 14;
    --from: var(--color-violet-500);
    --to: var(--color-fuchsia-500);
  "
></div>
<div
  class="h rounded-lg linear from to"
  style="
    --h: 14;
    --linear: 65deg in oklab;
    --from: var(--color-purple-500);
    --to: var(--color-pink-500);
  "
></div>
```

## Adding a radial gradient

Use the `radial` utility with the color stop utilities to add a radial gradient to an element. Use the `--radial` custom property to set a custom position (e.g., `at 50% 75%`):

```html
<div
  class="display-flex justify-around p sm:p"
  style="
    --p: 8;
    --sm-p: 12;
  "
>
  <div
    class="size rounded-full radial from to from-position sm:size"
    style="
      --size: 18;
      --from: var(--color-pink-400);
      --to: var(--color-fuchsia-700);
      --from-position: 40%;
      --sm-size: 24;
    "
  ></div>
  <div
    class="size rounded-full radial from via to to-position sm:size"
    style="
      --size: 18;
      --radial: at 50% 75%;
      --from: var(--color-sky-200);
      --via: var(--color-blue-400);
      --to: var(--color-indigo-900);
      --to-position: 90%;
      --sm-size: 24;
    "
  ></div>
  <div
    class="size rounded-full radial from to to-position sm:size"
    style="
      --size: 18;
      --radial: at 25% 25%;
      --from: var(--color-white);
      --to: var(--color-zinc-900);
      --to-position: 75%;
      --sm-size: 24;
    "
  ></div>
</div>
```

## Adding a conic gradient

Use the `conic` utility with the color stop utilities to add a conic gradient to an element. Use the `--conic` custom property to set a custom starting angle or interpolation mode (e.g., `from 180deg in oklab`, or `in oklch decreasing hue`):

```html
<div
  class="display-flex justify-around p sm:p"
  style="
    --p: 8;
    --sm-p: 12;
  "
>
  <div
    class="size rounded-full conic from to to-position sm:size"
    style="
      --size: 18;
      --from: var(--color-blue-600);
      --to: var(--color-sky-400);
      --to-position: 50%;
      --sm-size: 24;
    "
  ></div>
  <div
    class="size rounded-full conic from via to sm:size"
    style="
      --size: 18;
      --conic: from 180deg in oklab;
      --from: var(--color-indigo-600);
      --via: var(--color-indigo-50);
      --to: var(--color-indigo-600);
      --sm-size: 24;
    "
  ></div>
  <div
    class="size rounded-full conic from via to sm:size"
    style="
      --size: 18;
      --conic: in oklch decreasing hue;
      --from: var(--color-violet-700);
      --via: var(--color-lime-300);
      --to: var(--color-violet-700);
      --sm-size: 24;
    "
  ></div>
</div>
```

## Setting gradient color stops

Use the `from`, `via`, and `to` utilities together with the `--from`, `--via`, and `--to` custom properties to set the colors of the gradient stops:

```html
<div
  class="rounded-lg linear linear-to-r h from via to"
  style="
    --h: 10;
    --from: var(--color-indigo-500);
    --via: var(--color-purple-500);
    --to: var(--color-pink-500);
  "
></div>
```

## Setting gradient stop positions

Use the `from-position`, `via-position`, and `to-position` utilities together with the `--from-position`, `--via-position`, and `--to-position` custom properties to set more precise positions for the gradient color stops:

```html
<div
  class="rounded-lg linear linear-to-r h from from-position via via-position to to-position"
  style="
    --h: 10;
    --from: var(--color-indigo-500);
    --from-position: 10%;
    --via: var(--color-sky-500);
    --via-position: 30%;
    --to: var(--color-emerald-500);
    --to-position: 90%;
  "
></div>
```
