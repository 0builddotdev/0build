export function dismissFixture(target: HTMLElement, trigger: HTMLElement | null): boolean {
  const detail = { target, trigger };

  const before = new CustomEvent('z-fix-single:before-hide', {
    bubbles: true,
    composed: true,
    cancelable: true,
    detail,
  });

  target.dispatchEvent(before);

  if (before.defaultPrevented) {
    return false;
  }

  if (target.classList.contains('z-fix-single')) {
    target.dispatchEvent(
      new CustomEvent('z-fix-single:hide', { bubbles: true, composed: true, detail }),
    );
  }

  target.dispatchEvent(new CustomEvent('z-fix-other:close', { bubbles: true, detail }));
  target.remove();

  return true;
}