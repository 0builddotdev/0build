import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { live } from 'lit/directives/live.js';
import { InputMixin } from '$js/hwc/mixins/input';
import { Hwc } from '$js/hwc/hwc';
import { startPointerTrack } from '$js/shared/helpers/gesture';
import { svgIcon } from '$js/shared/helpers/svg';

const HOLD_DELAY = 400;

const HOLD_INTERVAL = 60;

const CLICK_GUARD_MS = 500;

@customElement('z-input-number')
export class InputNumber extends InputMixin(Hwc) {
  protected readonly 'cls-default-element' = 'host-inner';

  protected readonly 'stl-default-element' = 'host-inner';

  protected readonly 'input-event' = 'z-input-number:input';

  @property({ type: Number })
  min: number | undefined = undefined;

  @property({ type: Number })
  max: number | undefined = undefined;

  @property({ type: Number })
  step = 1;

  @property({ type: Boolean })
  wheel = false;

  @property({ type: String })
  'aria-label': string = '';

  /** Raw text shown in the field; differs from `value` only while the user is typing. */
  @state()
  private $display: string = '';

  private holdTimer: ReturnType<typeof setTimeout> | null = null;

  private clickGuardTimer: ReturnType<typeof setTimeout> | null = null;

  private stopPointerTrack: (() => void) | null = null;

  /** Fallback guard so pointer-triggered clicks reporting `detail === 0` do not step a second time. */
  private pointerStepped = false;

  private readonly defaultI18n = {
    increment: 'Increase',
    decrement: 'Decrease',
  };

  @state()
  protected $cls: Record<string, string> = {
    'host-inner': 'z-input-number',
    input: 'z-input-number-input',
    decrement: 'z-input-number-button z-input-number-decrement',
    increment: 'z-input-number-button z-input-number-increment',
  };

  protected get $value(): string {
    return this.value;
  }

  protected get $text(): string {
    return this.$display;
  }

  private get precision(): number {
    const decimals = (n: number | undefined) => {
      if (n === undefined || !Number.isFinite(n)) {
        return 0;
      }

      const s = n.toString();

      return s.includes('.') ? s.split('.')[1].length : 0;
    };

    return Math.max(decimals(this.step), decimals(this.min));
  }

  private get numericValue(): number | null {
    if (this.value.trim() === '') {
      return null;
    }

    const n = Number(this.value);

    return Number.isFinite(n) ? n : null;
  }

  private get hasMin(): boolean {
    return this.min !== undefined && Number.isFinite(this.min);
  }

  private get hasMax(): boolean {
    return this.max !== undefined && Number.isFinite(this.max);
  }

  protected initializeValue(): void {
    if (this.value.trim() !== '') {
      const n = Number(this.value);

      this.value = Number.isFinite(n) ? this.format(this.snap(n)) : '';
    }

    this.$display = this.value;
  }

  disconnectedCallback(): void {
    this.stopHold();
    this.clearClickGuard();
    super.disconnectedCallback();
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);

    // External value changes (attribute / property) refresh the visible text.
    if (changed.has('value') && this.value !== this.$display) {
      const input = this.querySelector<HTMLInputElement>('input[role="spinbutton"]');

      if (!input || document.activeElement !== input) {
        this.$display = this.value;
      }
    }
  }

  private format(n: number): string {
    return n.toFixed(this.precision);
  }

  private clamp(n: number): number {
    if (this.hasMin && n < this.min!) {
      n = this.min!;
    }

    if (this.hasMax && n > this.max!) {
      n = this.max!;
    }

    return n;
  }

  /** Snap to the step grid (anchored at `min`, like native inputs) and clamp. */
  private snap(n: number): number {
    const step = this.step > 0 ? this.step : 1;
    const base = this.hasMin ? this.min! : 0;
    const snapped = base + Math.round((n - base) / step) * step;

    let result = parseFloat(snapped.toFixed(this.precision));

    result = this.clamp(result);

    // Clamping to a max that is off-grid can land between steps; step back onto the grid.
    const k = (result - base) / step;

    if (this.hasMax && result === this.max && Math.abs(k - Math.round(k)) > 1e-9) {
      const floored = base + Math.floor((result - base) / step) * step;

      result = parseFloat(floored.toFixed(this.precision));
    }

    return result;
  }

  private setValue(next: string): void {
    this.$display = next;

    if (next === this.value) {
      return;
    }

    this.value = next;
    this.emit();
  }

  private stepBy(multiplier: number): void {
    if (this.disabled) {
      return;
    }

    const step = this.step > 0 ? this.step : 1;
    const typed = Number(this.$display);
    const current =
      this.$display.trim() !== '' && Number.isFinite(typed)
        ? typed
        : (this.numericValue ?? (this.hasMin ? Math.max(this.min!, 0) : 0));

    // Starting from empty: the first press lands on the starting point instead of skipping it.
    const next =
      this.$display.trim() === '' && this.numericValue === null
        ? current
        : current + step * multiplier;

    this.setValue(this.format(this.snap(next)));
  }

  private jumpTo(bound: 'min' | 'max'): void {
    if (bound === 'min' && this.hasMin) {
      this.setValue(this.format(this.min!));
    }

    if (bound === 'max' && this.hasMax) {
      this.setValue(this.format(this.snap(this.max!)));
    }
  }

  /** Commit typed text: parse, snap, clamp; revert if it is not a number. */
  private commit(): void {
    const raw = this.$display.trim();

    if (raw === '') {
      this.setValue('');

      return;
    }

    const n = Number(raw.replace(',', '.'));

    if (!Number.isFinite(n)) {
      this.$display = this.value;

      return;
    }

    this.setValue(this.format(this.snap(n)));
  }

  private atMin(): boolean {
    const n = this.numericValue;

    return this.hasMin && n !== null && n <= this.min!;
  }

  private atMax(): boolean {
    const n = this.numericValue;

    if (!this.hasMax || n === null) {
      return false;
    }

    const step = this.step > 0 ? this.step : 1;

    return n + step > this.max! + Number.EPSILON;
  }

  private onInput = (e: Event): void => {
    this.$display = (e.target as HTMLInputElement).value;
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.disabled) {
      return;
    }

    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        this.stepBy(1);
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.stepBy(-1);
        break;
      case 'PageUp':
        e.preventDefault();
        this.stepBy(10);
        break;
      case 'PageDown':
        e.preventDefault();
        this.stepBy(-10);
        break;
      case 'Home':
        if (this.hasMin) {
          e.preventDefault();
          this.jumpTo('min');
        }

        break;
      case 'End':
        if (this.hasMax) {
          e.preventDefault();
          this.jumpTo('max');
        }

        break;
      case 'Enter':
        this.commit();
        break;
      default:
    }
  };

  private onWheel = (e: WheelEvent): void => {
    if (!this.wheel || this.disabled || document.activeElement !== e.currentTarget) {
      return;
    }

    if (e.deltaY === 0) {
      return;
    }

    e.preventDefault();
    this.stepBy(e.deltaY < 0 ? 1 : -1);
  };

  private onButtonPointerDown = (e: PointerEvent, direction: 1 | -1): void => {
    if (this.disabled || !e.isPrimary || e.button !== 0) {
      return;
    }

    // Keep focus where it is (usually the field) so blur does not commit mid-hold.
    e.preventDefault();

    this.clearClickGuard();
    this.pointerStepped = true;
    this.stopHold();
    this.stepBy(direction);

    const atLimit = () => (direction > 0 && this.atMax()) || (direction < 0 && this.atMin());

    const repeat = () => {
      if (atLimit()) {
        this.stopHold();

        return;
      }

      this.stepBy(direction);
      this.holdTimer = setTimeout(repeat, HOLD_INTERVAL);
    };

    if (!atLimit()) {
      this.holdTimer = setTimeout(repeat, HOLD_DELAY);
    }

    this.stopPointerTrack = startPointerTrack(e.pointerId, {
      onMove: () => {},
      onUp: () => {
        this.stopHold();
        this.clearClickGuard();
        this.clickGuardTimer = setTimeout(() => {
          this.pointerStepped = false;
          this.clickGuardTimer = null;
        }, CLICK_GUARD_MS);
      },
    });

    if (typeof window !== 'undefined') {
      window.addEventListener('blur', this.onWindowBlur);
    }
  };

  /** Clicks without a pointerdown first (assistive tech, `element.click()`) still step once. */
  private onButtonClick = (e: MouseEvent, direction: 1 | -1): void => {
    const pointerType = 'pointerType' in e ? (e as PointerEvent).pointerType : '';

    if (e.detail !== 0 || pointerType !== '') {
      if (!this.stopPointerTrack) {
        this.clearClickGuard();
        this.pointerStepped = false;
      }

      return;
    }

    if (this.pointerStepped) {
      this.clearClickGuard();
      this.pointerStepped = false;

      return;
    }

    this.stepBy(direction);
  };

  private onButtonContextMenu = (e: Event): void => {
    if (this.stopPointerTrack) {
      e.preventDefault();
    }
  };

  private onWindowBlur = (): void => {
    this.stopHold();
  };

  private clearClickGuard(): void {
    if (this.clickGuardTimer !== null) {
      clearTimeout(this.clickGuardTimer);
      this.clickGuardTimer = null;
    }
  }

  private stopHold(): void {
    if (this.holdTimer) {
      clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }

    this.stopPointerTrack?.();
    this.stopPointerTrack = null;

    if (typeof window !== 'undefined') {
      window.removeEventListener('blur', this.onWindowBlur);
    }
  }

  protected $icons(icon: string) {
    return super.$icons(icon) ?? (icon === 'plus' || icon === 'minus' ? svgIcon(icon) : undefined);
  }

  render() {
    const n = this.numericValue;

    return html`
      <div
        data-part="host-inner"
        data-host-inner
        class="${this.$cls['host-inner']} ${this.disabled ? 'z-disabled' : ''}"
        style=${this.partStyle('host-inner')}
        data-disabled="${this.disabled}"
      >
        <button
          type="button"
          data-part="decrement"
          class="${this.$cls['decrement']}"
          style=${this.partStyle('decrement')}
          tabindex="-1"
          aria-label="${this.getI18nText('decrement', this.defaultI18n)}"
          ?disabled=${this.disabled || this.atMin()}
          @pointerdown=${(e: PointerEvent) => this.onButtonPointerDown(e, -1)}
          @click=${(e: MouseEvent) => this.onButtonClick(e, -1)}
          @contextmenu=${this.onButtonContextMenu}
        >
          ${this.$icons('minus')}
        </button>
        <input
          data-part="input"
          class="${this.$cls['input']}"
          style=${this.partStyle('input')}
          type="text"
          inputmode="decimal"
          autocomplete="off"
          role="spinbutton"
          aria-label="${this['aria-label'] || nothing}"
          aria-valuenow="${n ?? nothing}"
          aria-valuemin="${this.hasMin ? this.min! : nothing}"
          aria-valuemax="${this.hasMax ? this.max! : nothing}"
          aria-required="${this.required}"
          placeholder="${this.placeholder}"
          ?disabled=${this.disabled}
          .value=${live(this.$display)}
          @input=${this.onInput}
          @keydown=${this.onKeyDown}
          @blur=${() => this.commit()}
          @wheel=${this.onWheel}
        />
        <button
          type="button"
          data-part="increment"
          class="${this.$cls['increment']}"
          style=${this.partStyle('increment')}
          tabindex="-1"
          aria-label="${this.getI18nText('increment', this.defaultI18n)}"
          ?disabled=${this.disabled || this.atMax()}
          @pointerdown=${(e: PointerEvent) => this.onButtonPointerDown(e, 1)}
          @click=${(e: MouseEvent) => this.onButtonClick(e, 1)}
          @contextmenu=${this.onButtonContextMenu}
        >
          ${this.$icons('plus')}
        </button>
        ${this.renderHidden()}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'z-input-number': InputNumber;
  }
}
