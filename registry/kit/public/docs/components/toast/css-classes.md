# Toast — CSS Classes

> Part of the [Toast](https://next.0build.dev/docs/components/toast.md) reference.

| Class | Role | Applies to | Description |
| --- | --- | --- | --- |
| `.z-toast` | `root` | `.z-toaster` | Root class of a single toast (`li`); absolutely positioned in the stack with enter/leave transitions. |
| `.z-toast-action` | `element` | `.z-toaster` | Primary action button or link (`a[href]`) of the toast. |
| `.z-toast-actions` | `element` | `.z-toaster` | Row holding the action and cancel controls. |
| `.z-toast-blur` | `modifier` | `.z-toaster` | Applies a backdrop blur and a slightly translucent background to one toast. |
| `.z-toast-cancel` | `element` | `.z-toaster` | Cancel button or link (`a[href]`) of the toast. |
| `.z-toast-close` | `element` | `.z-toaster` | Close button in the top inline-end corner, shown when `closeButton` is enabled. |
| `.z-toast-content` | `element` | `.z-toaster` | Column holding the title and description. |
| `.z-toast-description` | `element` | `.z-toaster` | Muted secondary line under the title. |
| `.z-toast-icon` | `element` | `.z-toaster` | Status icon slot at the start of the toast; colored by `data-status`. |
| `.z-toast-title` | `element` | `.z-toaster` | Medium-weight toast title. |
| `.z-toaster` | `root` | `.z-toaster` | Root class of the fixed toaster group (`ol` appended to `body`); positions the stack at a screen corner or edge. |
| `.z-toaster-blur` | `modifier` | `.z-toaster` | Applies the backdrop blur to every toast in the group. |
