import { html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { validateDate, formatDate } from '../../shared/helpers/date';
import { BaseCalendarMixin } from '../mixins/base-calendar';
import { InputMixin } from '$js/hwc/mixins/input';
import { Hwc } from '$js/hwc/hwc';
import { DropdownMixin } from '$js/hwc/mixins/dropdown';

@customElement('z-input-date-range')
export class InputDateRange extends BaseCalendarMixin(DropdownMixin(InputMixin(Hwc))) {
  protected 'cls-default-element' = 'button';

  protected 'stl-default-element' = 'button';

  protected 'input-event' = 'z-input-date-range:change';

  @property({ type: String, attribute: 'display-format' })
  'display-format': string = 'MMM DD, YYYY';

  /** Committed range start (`YYYY-MM-DD`); only changes once a full range is picked. */
  @state()
  private $start: string | undefined;

  @state()
  private $end: string | undefined;

  private lastEmitted = '';

  @state()
  protected $cls: Record<string, string> = {
    dropdown: 'z-dropdown z-datepicker-dropdown',
  };

  private readonly defaultI18n = {
    'button-label': 'Select date range',
    'dialog-label': 'Date range picker',
    selected: 'selected',
    placeholder: 'Select a date range',
    separator: ' – ',
  };

  protected get $value(): string {
    return this.$start && this.$end ? `${this.$start},${this.$end}` : '';
  }

  protected get $text(): string {
    if (this.$start && this.$end) {
      return `${this.format(this.$start)}${this.getI18nText('separator', this.defaultI18n)}${this.format(this.$end)}`;
    }

    return this.placeholder || this.getI18nText('placeholder', this.defaultI18n);
  }

  private format(day: string): string {
    try {
      return formatDate(new Date(`${day}T00:00:00`), this['display-format'], this.lang);
    } catch (error) {
      console.error('[z-input-date-range] Failed to format date:', error);

      return day;
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.closeDropdown();
  }

  protected initializeValue(): void {
    this.parseValue();
    this.lastEmitted = this.$value;
  }

  private parseValue(): void {
    const parts = this.value
      .split(',')
      .map(p => p.trim())
      .filter(Boolean);

    if (parts.length !== 2) {
      this.$start = undefined;
      this.$end = undefined;

      if (parts.length) {
        console.error(`[z-input-date-range] Expected "start,end" for value, got: "${this.value}".`);
      }

      return;
    }

    try {
      const [a, b] = parts.map(p => validateDate(p).toISOString().slice(0, 10)).sort();

      this.$start = a;
      this.$end = b;
    } catch (error) {
      console.error('[z-input-date-range] Failed to initialize value:', error);
    }
  }

  protected firstUpdated(changed: PropertyValues): void {
    super.firstUpdated?.(changed);

    this.HTMLButton = this.renderRoot.querySelector('button[data-part="button"]');
    this.HTMLDrop = this.renderRoot.querySelector('[data-part="dropdown"]');

    this.renderRoot
      .querySelector('z-calendar-range')
      ?.addEventListener('z-calendar-range:change', this.onCalendarChange);
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);

    if (changed.has('value') && this.hasUpdated && this.value !== this.$value) {
      this.parseValue();
    }
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);

    if (changed.has('$start') || changed.has('$end')) {
      this.emit();
    }
  }

  protected emit(): void {
    const value = this.$value;

    if (value === this.lastEmitted) {
      return;
    }

    this.lastEmitted = value;
    this.dispatchEvent(
      new CustomEvent(this['input-event'], {
        detail: { value, start: this.$start ?? '', end: this.$end ?? '' },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private onCalendarChange = (e: Event): void => {
    e.stopPropagation();
    const { start, end } = (e as CustomEvent).detail as { start: string; end: string };

    // A new start alone is a pick in progress; the field keeps its range until the end is picked.
    // Echoes of our own value (set from outside and passed down) are not user picks.
    if (!start || !end || (start === this.$start && end === this.$end && !this.$open)) {
      return;
    }

    this.$start = start;
    this.$end = end;
    this.value = this.$value;

    if (this.$open) {
      this.$open = false;
      this.HTMLButton?.focus();
    }
  };

  /** Called by DropdownMixin on close: drop an unfinished pick so the calendar shows the field's range again. */
  protected onDropClose(): void {
    const calendar = this.renderRoot.querySelector('z-calendar-range');

    if (calendar && calendar.value !== this.$value) {
      this.requestUpdate();
    }
  }

  /** Clears the range. */
  clear(): void {
    this.$start = undefined;
    this.$end = undefined;
    this.value = '';
  }

  private onButtonClick = () => {
    if (this.disabled) {
      return;
    }

    this.$open = !this.$open;
  };

  private get buttonLabel(): string {
    const baseLabel = this.getI18nText('button-label', this.defaultI18n);

    if (this.$value) {
      return `${baseLabel}, ${this.getI18nText('selected', this.defaultI18n)}: ${this.$text}`;
    }

    return baseLabel;
  }

  /** Submits as `name[]` (start, end) once a range is picked. */
  protected renderHidden() {
    if (!this.name || !this.$start || !this.$end) {
      return '';
    }

    const formAttr = ifDefined(this.form || undefined);

    return [this.$start, this.$end].map(
      v => html`<input form="${formAttr}" name="${this.name}[]" type="hidden" value="${v}" />`,
    );
  }

  render() {
    return html`
      <div
        data-host-inner
        data-part="host-inner"
        class="${this.$cls['host-inner']}"
        style=${this.partStyle('host-inner')}
      >
        <div class="z-position-relative">
          <button
            data-part="button"
            class="${this.$cls.button}"
            style=${this.partStyle('button')}
            type="button"
            ?disabled=${this.disabled}
            aria-label="${this.buttonLabel}"
            aria-haspopup="dialog"
            aria-expanded="${this.$open}"
            @click="${this.onButtonClick}"
          >
            <span
              data-part="button-text"
              class="${this.$cls['button-text']}"
              style=${this.partStyle('button-text')}
            >
              ${this.$text}
            </span>
            <span data-part="icon" class="${this.$cls.icon}" style=${this.partStyle('icon')}>
              ${this.$icons('calendar') || nothing}
            </span>
          </button>

          <div
            data-part="dropdown"
            class="${this.$cls.dropdown}"
            style=${this.partStyle('dropdown')}
            ?hidden="${!this.$open}"
            role="dialog"
            aria-label="${this.getI18nText('dialog-label', this.defaultI18n)}"
          >
            <z-calendar-range
              data-part="calendar"
              class="${this.$cls.calendar}"
              style=${this.partStyle('calendar')}
              .starts-with=${this['starts-with']}
              .disabled-dates=${this['disabled-dates']}
              .marked-dates=${this['marked-dates']}
              .i18n=${this.i18n}
              .view-date=${this.$start ?? this['view-date']}
              .min=${this.min}
              .max=${this.max}
              .value=${live(this.$value)}
              ?jumpable=${this.jumpable}
              .weekday-format=${this['weekday-format']}
              .lang=${this.lang}
            ></z-calendar-range>
          </div>
        </div>

        ${this.renderHidden()}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'z-input-date-range': InputDateRange;
  }
}
