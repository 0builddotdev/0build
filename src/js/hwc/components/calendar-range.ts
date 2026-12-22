import { html, type PropertyValues } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { type ClassInfo } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { validateDate } from '../../shared/helpers/date';
import { Calendar, type Day } from './calendar';

const isoDay = (iso: string | undefined) => (iso ? iso.slice(0, 10) : '');

@customElement('z-calendar-range')
export class CalendarRange extends Calendar {
  protected 'input-event' = 'z-calendar-range:change';

  /** Range start, as the full ISO string used by day buttons (`data-iso`). */
  @state()
  protected $start: string | undefined;

  @state()
  protected $end: string | undefined;

  /** Day under the pointer or keyboard focus while picking the end; drives the preview. */
  @state()
  protected $hover: string | undefined;

  private lastEmitted = '';

  private tabAnchor: string | undefined;

  constructor() {
    super();

    this.$cls = {
      ...this.$cls,
      'day-in-range': 'z-cal-in-range',
      'day-range-start': 'z-cal-range-start',
      'day-range-end': 'z-cal-range-end',
      'day-range-preview': 'z-cal-range-preview',
    };
  }

  /** `start,end` as `YYYY-MM-DD,YYYY-MM-DD`; empty until both ends are picked. */
  protected get $value(): string {
    return this.$start && this.$end ? `${isoDay(this.$start)},${isoDay(this.$end)}` : '';
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('pointerover', this.onHover);
    this.addEventListener('focusin', this.onHover);
    this.addEventListener('pointerleave', this.onLeave);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('pointerover', this.onHover);
    this.removeEventListener('focusin', this.onHover);
    this.removeEventListener('pointerleave', this.onLeave);
  }

  protected initializeValue(): void {
    this.parseValue();
    this.lastEmitted = this.$value;

    if (this.$start) {
      this['view-date'] = isoDay(this.$start);
    }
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
        console.error(`[z-calendar-range] Expected "start,end" for value, got: "${this.value}".`);
      }

      return;
    }

    try {
      const [a, b] = parts.map(p => validateDate(p).toISOString()).sort();

      this.$start = a;
      this.$end = b;
    } catch (e) {
      console.error(`[z-calendar-range] Invalid date format for value: "${this.value}".`, e);
    }
  }

  protected willUpdate(changed: PropertyValues): void {
    super.willUpdate(changed);

    // External value changes (attribute / property) replace the selection.
    if (changed.has('value') && this.hasUpdated && this.value !== this.$value) {
      this.parseValue();
    }

    this.tabAnchor = this.resolveTabAnchor();
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);

    if (changed.has('$start') || changed.has('$end')) {
      this.emit();
    }
  }

  /** Emits only when the value actually changed (the base also emits on focus-anchor moves). */
  protected emit(): void {
    const value = this.$value;

    if (value === this.lastEmitted) {
      return;
    }

    this.lastEmitted = value;
    this.dispatchEvent(
      new CustomEvent(this['input-event'], {
        detail: { value, start: isoDay(this.$start), end: isoDay(this.$end) },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected select(day: Day): void {
    const iso = day.ISOString;

    if (!this.$start || this.$end) {
      // Nothing picked yet, or a complete range: start over.
      this.$start = iso;
      this.$end = undefined;
    } else {
      const [a, b] = [this.$start, iso].sort();

      if (this.crossesDisabled(a, b)) {
        // A range may not contain disabled dates: treat the click as a new start.
        this.$start = iso;
        this.$end = undefined;
      } else {
        this.$start = a;
        this.$end = b;
      }
    }

    this.$hover = undefined;
    this.value = this.$value;
    super.select(day);
  }

  /** Clears the selection. */
  clear(): void {
    this.$start = undefined;
    this.$end = undefined;
    this.$hover = undefined;
    this.value = '';
  }

  private crossesDisabled(a: string, b: string): boolean {
    const from = isoDay(a);
    const to = isoDay(b);

    return this.parseDates(this['disabled-dates']).some(d => d > from && d < to);
  }

  private onHover = (e: Event): void => {
    const button = (e.target as Element | null)?.closest?.('button[data-iso]');
    const picking = this.$start && !this.$end;
    const next = picking && button ? (button.getAttribute('data-iso') ?? undefined) : undefined;

    if (next !== this.$hover) {
      this.$hover = next;
    }
  };

  private onLeave = (): void => {
    this.$hover = undefined;
  };

  /** The visible span: the picked range, or start → hovered day while picking the end. */
  private get span(): { from: string; to: string; preview: boolean } | null {
    if (this.$start && this.$end) {
      return { from: this.$start, to: this.$end, preview: false };
    }

    if (this.$start && this.$hover && this.$hover !== this.$start) {
      const [from, to] = [this.$start, this.$hover].sort();

      if (this.crossesDisabled(from, to)) {
        return null;
      }

      return { from, to, preview: true };
    }

    return null;
  }

  protected isSelected(day: Day): boolean {
    return day.ISOString === this.$start || day.ISOString === this.$end;
  }

  protected isTabStop(day: Day): boolean {
    return day.ISOString === this.tabAnchor;
  }

  /** One tab stop: last clicked day, then start, end, today, else the first enabled day of the month. */
  private resolveTabAnchor(): string | undefined {
    const days = this.calendar.flat();
    const usable = (iso: string | undefined) =>
      !!iso && days.some(d => d.ISOString === iso && !d.isDisabled);
    const today = days.find(d => d.isToday)?.ISOString;

    for (const candidate of [this.$active, this.$start, this.$end, today]) {
      if (usable(candidate)) {
        return candidate;
      }
    }

    return days.find(d => d.month === 'current' && !d.isDisabled)?.ISOString;
  }

  protected dayClasses(day: Day, isSelected: boolean): { cell: ClassInfo; button: ClassInfo } {
    const classes = super.dayClasses(day, isSelected);
    const span = this.span;
    const iso = day.ISOString;

    if (span) {
      const inside = iso > span.from && iso < span.to;

      classes.cell = {
        ...classes.cell,
        [this.$cls['day-in-range']]: inside,
        [this.$cls['day-range-start']]: iso === span.from,
        [this.$cls['day-range-end']]: iso === span.to,
        [this.$cls['day-range-preview']]:
          span.preview && (inside || iso === span.from || iso === span.to),
      };
    }

    return classes;
  }

  /** Submits as `name[]` (start, end) once both ends are picked. */
  protected renderHidden() {
    if (!this.name || !this.$start || !this.$end) {
      return '';
    }

    const formAttr = ifDefined(this.form || undefined);

    return [isoDay(this.$start), isoDay(this.$end)].map(
      v => html`<input form="${formAttr}" name="${this.name}[]" type="hidden" value="${v}" />`,
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'z-calendar-range': CalendarRange;
  }
}
