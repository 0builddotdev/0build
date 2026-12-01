# Sticky — CSS Classes

> Part of the [Sticky](https://next.0build.dev/docs/components/sticky.md) reference.

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-sticky` | `root` | `z-sticky` | Root class for a sticky element, also styled on the `z-sticky` host; creates the positioning and stacking context. |
| `.z-sticky-fixed` | `state` | `.z-sticky` | State class applied while the element is fixed; zeroes its margin so the fixed position matches the layout slot. |
| `.z-sticky-placeholder` | `element` | `.z-sticky` | Spacer inserted after the element while it is fixed to preserve the layout slot; pointer events are disabled so content beneath stays clickable. |
