import { html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

abstract class Hwc extends HTMLElement {
  @state()
  protected $cls: Record<string, string> = {};

  protected partStyle(part: string): string {
    return part;
  }

  protected $icons(icon: string): unknown {
    return icon;
  }

  protected getI18nText(key: string, defaults: Record<string, string> = {}): string {
    return defaults[key] ?? '';
  }
}

@customElement('z-fixture-render')
export class FixtureRender extends Hwc {
  protected 'cls-default-element' = 'root';
  protected 'stl-default-element' = 'root';

  @property({ type: String })
  icon: string = '';

  @state()
  protected $cls: Record<string, string> = { root: 'z-fix', extra: 'z-fix-extra' };

  private readonly defaultI18n = { 'go-label': 'Go' };

  protected $icons(icon: string) {
    return icon === 'star' ? 'svg' : undefined;
  }

  render() {
    const label = this.getI18nText('go-label', this.defaultI18n);

    return html`
      <div data-part="root" role="region" aria-label="Fixture">
        <button data-part="action" aria-label=${label} aria-pressed=${false ? 'true' : 'false'}>
          ${this.icon ? this.$icons(this.icon) : this.$icons('star')}
        </button>
        <span class=${this.$cls['render-only']} style=${this.partStyle('render-only')}></span>
      </div>
    `;
  }
}
