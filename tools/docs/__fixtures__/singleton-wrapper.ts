function emitFixtureEvent(trigger: HTMLElement, name: 'show' | 'hide', el: HTMLDivElement): void {
  trigger.dispatchEvent(
    new CustomEvent(`z-fix-wrap:${name}`, {
      bubbles: true,
      composed: true,
      detail: { trigger, tooltip: el },
    }),
  );
}

export function readFixtureOptions(trigger: HTMLElement): string {
  return (trigger.getAttribute('data-fix-wrap') ?? '').trim();
}

export function showFixture(trigger: HTMLElement): void {
  const el = document.createElement('div');

  el.setAttribute('data-side', 'top');
  emitFixtureEvent(trigger, 'show', el);
}

export function hideFixture(trigger: HTMLElement): void {
  emitFixtureEvent(trigger, 'hide', document.createElement('div'));
}