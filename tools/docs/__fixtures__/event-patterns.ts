import { customElement } from 'lit/decorators.js';

type Constructor<T = {}> = abstract new (...args: any[]) => T;

abstract class Hwc extends HTMLElement {}

export const EmitterMixin = <TBase extends Constructor<Hwc>>(BaseClass: TBase) => {
  abstract class Emitter extends BaseClass {
    protected 'input-event': string = '';

    protected emit() {
      this.dispatchEvent(
        new CustomEvent(this['input-event'], {
          detail: { value: '' as string },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }
  return Emitter;
};

@customElement('z-fixture-events')
export class FixtureEvents extends EmitterMixin(Hwc) {
  protected override 'input-event' = 'z-fixture-events:change';

  protected readonly 'dialog-event-prefix' = 'z-fixture-events';

  private dispatch(suffix: string, cancelable: boolean = false) {
    this.dispatchEvent(
      new CustomEvent(`${this['dialog-event-prefix']}:${suffix}`, {
        bubbles: true,
        composed: true,
        cancelable,
      }),
    );
  }

  public fire(): void {
    this.dispatch('before-fire', true);
    this.dispatch('fired');
    this.emit();
    this.dispatchEvent(
      new CustomEvent('z-fixture-events:literal', { detail: { n: 1 as number }, bubbles: true }),
    );
  }
}
