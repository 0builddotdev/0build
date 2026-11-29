import { dismissFixture } from './singleton-driver';

function findNearestFixtureTarget(start: Element | null): HTMLElement | null {
  let current = start?.parentElement ?? null;

  while (current) {
    if (current.matches('.z-fix-single, [data-fix-dismissible]')) {
      return current;
    }

    current = current.parentElement;
  }

  return null;
}

export function handleFixtureClick(event: MouseEvent): void {
  const clicked = event.target instanceof Element ? event.target : null;
  const trigger = clicked?.closest<HTMLElement>('[data-fix-toggle], [data-fix-close]');

  if (!trigger) {
    return;
  }

  const toggleSelector = trigger.getAttribute('data-fix-toggle');

  if (toggleSelector !== null) {
    document.querySelectorAll(toggleSelector).forEach(el => el.remove());

    return;
  }

  const closeSelector = trigger.getAttribute('data-fix-close');

  if (closeSelector !== null) {
    const ancestor = findNearestFixtureTarget(trigger);

    if (ancestor) {
      dismissFixture(ancestor, trigger);
    }
  }
}