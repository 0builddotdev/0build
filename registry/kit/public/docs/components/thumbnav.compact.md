# Thumb Nav (`.z-thumbnav`)

> Thumbnail navigation for lightboxes and galleries, with an overlay highlight on hover/active.

- **Kind:** css
- **Category:** navigation

## Examples

### Usage

To create a navigation with thumbnails, use the following classes. This component is built with Flexbox.

```html
<ul class="z-thumbnav">
  <li class="z-active">
    <a href="#">
      <img src="https://picsum.photos/id/1018/800/533" width="100" height="67" alt="" />
    </a>
  </li>
  <li>
    <a href="#">
      <img src="https://picsum.photos/id/1002/800/533" width="100" height="67" alt="" />
    </a>
  </li>
  <li>
    <a href="#">
      <img src="https://picsum.photos/id/1015/800/533" width="100" height="67" alt="" />
    </a>
  </li>
</ul>
```

### Vertical alignment

The thumbnav can also be displayed vertically. Just add the `.z-thumbnav-vertical` modifier.

```html
<ul class="z-thumbnav z-thumbnav-vertical">
  <li class="z-active">
    <a href="#">
      <img src="https://picsum.photos/id/1018/800/533" width="100" height="67" alt="" />
    </a>
  </li>
  <li>
    <a href="#">
      <img src="https://picsum.photos/id/1002/800/533" width="100" height="67" alt="" />
    </a>
  </li>
  <li>
    <a href="#">
      <img src="https://picsum.photos/id/1015/800/533" width="100" height="67" alt="" />
    </a>
  </li>
</ul>
```

### Position as overlay

To position the thumbnav on top of an element or the Slideshow component for example, add one of the `.z-position-*` classes from the Position component to a `div` element wrapping the thumbnav. To create a position context on the container, add the `.z-position-relative` class.

```html
<z-slideshow class="z-position-relative" animation="fade" ratio="16:9">
  <div class="z-slideshow-items">
    <div>
      <img
        src="https://picsum.photos/id/1018/800/533"
        alt="Mountain landscape"
        style="width: 100%; height: 100%; object-fit: cover"
      />
    </div>
    <div>
      <img
        src="https://picsum.photos/id/1002/800/533"
        alt="Coastal rocks"
        style="width: 100%; height: 100%; object-fit: cover"
      />
    </div>
    <div>
      <img
        src="https://picsum.photos/id/1015/800/533"
        alt="River valley"
        style="width: 100%; height: 100%; object-fit: cover"
      />
    </div>
  </div>

  <div class="z-position-small z-position-bottom-center">
    <ul class="z-slideshow-nav z-thumbnav">
      <li data-slideshow-item="0">
        <a href="#">
          <img src="https://picsum.photos/id/1018/800/533" width="100" height="67" alt="Slide 1" />
        </a>
      </li>
      <li data-slideshow-item="1">
        <a href="#">
          <img src="https://picsum.photos/id/1002/800/533" width="100" height="67" alt="Slide 2" />
        </a>
      </li>
      <li data-slideshow-item="2">
        <a href="#">
          <img src="https://picsum.photos/id/1015/800/533" width="100" height="67" alt="Slide 3" />
        </a>
      </li>
    </ul>
  </div>
</z-slideshow>
```

## Reference inventories

- [CSS Variables (6)](https://next.0build.dev/docs/components/thumbnav/css-vars.md)
- [CSS Classes (2)](https://next.0build.dev/docs/components/thumbnav/css-classes.md)

## Notes

- Thumbnav is a CSS layer; the lightbox generates items from `data-thumb` URLs.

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

- [Lightbox](https://next.0build.dev/docs/components/lightbox.md)
- [Dot Nav](https://next.0build.dev/docs/components/dotnav.md)
