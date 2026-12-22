import { type PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Controller } from '$js/controllers/controller';
import { ScrollbarEngine, type ScrollbarVisibility } from '$js/shared/helpers/scrollbar';

interface Cls extends Record<string, string> {
  default: string;
  track: string;
  'track-x': string;
  'track-y': string;
  thumb: string;
}

/**
 * Custom, consistent scrollbar for a scroll area. The `[data-scroll-viewport]` child scrolls
 * natively; this element draws the bar over it. Until the script runs, the native scrollbar shows.
 */
@customElement('z-scroll')
export class Scroll extends Controller {
  protected readonly eventPrefix = 'z-scroll';

  protected override readonly 'cls-default-element': string = 'default';

  protected override $cls: Cls = {
    default: 'z-scroll',
    track: 'z-scroll-track',
    'track-x': 'z-scroll-track-x',
    'track-y': 'z-scroll-track-y',
    thumb: 'z-scroll-thumb',
  };

  @property({ type: String })
  visibility: ScrollbarVisibility = 'auto';

  @property({ type: Number, attribute: 'idle-delay' })
  'idle-delay': number = 1000;

  private engine: ScrollbarEngine | null = null;

  private appliedHostCls = '';

  connectedCallback(): void {
    super.connectedCallback();

    if (this.isInitialized) {
      return;
    }

    // Children may not be parsed yet when the element upgrades during parsing.
    queueMicrotask(() => this.setup());
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.teardown();
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);

    if (changed.has('visibility') && this.engine) {
      this.engine.setVisibility(this.normalizedVisibility);
    }

    if (changed.has('cls') && this.isInitialized) {
      this.refresh();
    }
  }

  /** Re-reads the viewport and re-creates the bars (after swapping content or changing `cls`). */
  public refresh(): void {
    this.teardown();
    this.setup();
  }

  /** Re-measures sizes; call after layout changes that don't resize the viewport or its children. */
  public measure(): void {
    this.engine?.measure();
  }

  private get normalizedVisibility(): ScrollbarVisibility {
    return this.visibility === 'always' || this.visibility === 'never' ? this.visibility : 'auto';
  }

  private setup(): void {
    if (!this.isConnected || this.engine) {
      return;
    }

    const viewport = this.querySelector<HTMLElement>(':scope > [data-scroll-viewport]');

    if (!viewport) {
      console.warn('[z-scroll] Missing a direct child with [data-scroll-viewport].', this);

      return;
    }

    this.toggleClasses(this, this.appliedHostCls, false);
    this.appliedHostCls = this.$cls.default;
    this.toggleClasses(this, this.appliedHostCls, true);

    this.engine = new ScrollbarEngine(this, viewport, {
      visibility: this.normalizedVisibility,
      idleDelay: this['idle-delay'],
      cls: {
        track: this.$cls.track,
        'track-x': this.$cls['track-x'],
        'track-y': this.$cls['track-y'],
        thumb: this.$cls.thumb,
      },
    });

    this.isInitialized = true;
  }

  private teardown(): void {
    this.engine?.destroy();
    this.engine = null;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'z-scroll': Scroll;
  }
}
