import { customElement } from 'lit/decorators.js';

import { selectToObject } from '../../../src/js/shared/helpers/select';

@customElement('z-fix-data-source')
export class FixtureDataSource extends HTMLElement {
  private source: HTMLSelectElement | null = null;

  connectedCallback(): void {
    this.source = this.querySelector(':scope > select[data-fn="data-source"]');

    if (this.source) {
      const data = selectToObject(this.source);

      this.dispatchEvent(new CustomEvent('z-fix-data-source:parsed', { detail: data }));
    }
  }
}