import { customElement, property } from 'lit/decorators.js';

type Constructor<T = {}> = abstract new (...args: any[]) => T;

export abstract class Hwc extends HTMLElement {
  @property({ type: String })
  cls: string = '';
}

export const FakeMixin = <TBase extends Constructor<Hwc>>(BaseClass: TBase) => {
  abstract class Fake extends BaseClass {
    @property({ type: Boolean })
    flagged: boolean = false;
  }
  return Fake;
};

@customElement('z-fixture-mixin')
export class FixtureMixin extends FakeMixin(Hwc) {
  @property({ type: String })
  own: string = '';
}
