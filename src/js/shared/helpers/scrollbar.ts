import { startPointerTrack } from './gesture';

export type ScrollbarVisibility = 'auto' | 'always' | 'never';

type Axis = 'x' | 'y';

export interface ScrollbarOptions {
  visibility?: ScrollbarVisibility;
  /** Milliseconds after the last scroll before `data-scrolling` is removed (auto mode fades then). */
  idleDelay?: number;
  /** Class names for the injected elements. */
  cls?: Partial<Record<'track' | 'track-x' | 'track-y' | 'thumb', string>>;
}

interface AxisParts {
  track: HTMLElement;
  thumb: HTMLElement;
  /** Thumb length in px and the distance it can travel, from the last measure. */
  thumbSize: number;
  travel: number;
}

const DEFAULT_CLS = {
  track: 'z-scroll-track',
  'track-x': 'z-scroll-track-x',
  'track-y': 'z-scroll-track-y',
  thumb: 'z-scroll-thumb',
};

/**
 * Draws a custom scrollbar over a natively scrolling element.
 *
 * The viewport keeps `overflow: auto` and scrolls natively (wheel, touch momentum, keyboard,
 * find-in-page, anchors, screen readers); only the bar is custom. Tracks are injected into
 * `host`, which must be a positioned, non-scrolling ancestor of the viewport.
 *
 * State is exposed as attributes on the host for CSS: `data-scroll-ready`,
 * `data-overflow-x` / `data-overflow-y`, `data-scrolling`, `data-dragging`, `data-visibility`.
 */
export class ScrollbarEngine {
  private readonly parts: Record<Axis, AxisParts>;

  private readonly resizeObserver: ResizeObserver;

  private readonly mutationObserver: MutationObserver;

  private frame = 0;

  private idleTimer: ReturnType<typeof setTimeout> | null = null;

  private stopDrag: (() => void) | null = null;

  private options: Required<Pick<ScrollbarOptions, 'visibility' | 'idleDelay'>>;

  private readonly host: HTMLElement;

  private readonly viewport: HTMLElement;

  constructor(host: HTMLElement, viewport: HTMLElement, options: ScrollbarOptions = {}) {
    this.host = host;
    this.viewport = viewport;
    this.options = {
      visibility: options.visibility ?? 'auto',
      idleDelay: options.idleDelay ?? 1000,
    };

    const cls = { ...DEFAULT_CLS, ...options.cls };

    this.parts = {
      y: this.createAxis('y', cls),
      x: this.createAxis('x', cls),
    };

    this.viewport.addEventListener('scroll', this.onScroll, { passive: true });

    this.resizeObserver = new ResizeObserver(() => this.measure());
    this.observeSizes();

    // New or removed content children change the scroll size; keep observing them.
    this.mutationObserver = new MutationObserver(() => this.observeSizes());
    this.mutationObserver.observe(this.viewport, { childList: true });

    this.host.setAttribute('data-visibility', this.options.visibility);
    this.host.setAttribute('data-scroll-ready', '');
    this.measure();
  }

  /** Changes the visibility mode. */
  setVisibility(visibility: ScrollbarVisibility): void {
    this.options.visibility = visibility;
    this.host.setAttribute('data-visibility', visibility);
  }

  /** Re-measures sizes and repositions the thumbs. Call after layout changes the engine can't observe. */
  measure(): void {
    const v = this.viewport;
    const overflowY = v.scrollHeight - v.clientHeight > 1;
    const overflowX = v.scrollWidth - v.clientWidth > 1;

    this.host.toggleAttribute('data-overflow-y', overflowY);
    this.host.toggleAttribute('data-overflow-x', overflowX);

    this.measureAxis('y', overflowY, v.clientHeight, v.scrollHeight);
    this.measureAxis('x', overflowX, v.clientWidth, v.scrollWidth);
    this.position();
  }

  destroy(): void {
    cancelAnimationFrame(this.frame);

    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
    }

    this.stopDrag?.();
    this.viewport.removeEventListener('scroll', this.onScroll);
    this.resizeObserver.disconnect();
    this.mutationObserver.disconnect();

    for (const axis of ['x', 'y'] as const) {
      this.parts[axis].track.remove();
    }

    for (const attr of [
      'data-scroll-ready',
      'data-overflow-x',
      'data-overflow-y',
      'data-scrolling',
      'data-dragging',
      'data-visibility',
    ]) {
      this.host.removeAttribute(attr);
    }
  }

  private createAxis(axis: Axis, cls: typeof DEFAULT_CLS): AxisParts {
    const track = document.createElement('div');
    const thumb = document.createElement('div');

    track.className = `${cls.track} ${cls[axis === 'x' ? 'track-x' : 'track-y']}`;
    track.setAttribute('data-scroll-track', axis);
    // Decorative: native scrolling stays the accessible control.
    track.setAttribute('aria-hidden', 'true');
    thumb.className = cls.thumb;
    thumb.setAttribute('data-scroll-thumb', '');
    track.appendChild(thumb);
    this.host.appendChild(track);

    track.addEventListener('pointerdown', e => this.onTrackPointerDown(e, axis));
    // The track sits outside the viewport, so wheel over it would scroll the page; forward it.
    track.addEventListener('wheel', this.onTrackWheel, { passive: false });

    return { track, thumb, thumbSize: 0, travel: 0 };
  }

  private observeSizes(): void {
    this.resizeObserver.disconnect();
    this.resizeObserver.observe(this.viewport);

    for (const child of Array.from(this.viewport.children)) {
      this.resizeObserver.observe(child);
    }

    this.measure();
  }

  private measureAxis(axis: Axis, overflow: boolean, client: number, scroll: number): void {
    const part = this.parts[axis];

    if (!overflow) {
      part.thumbSize = 0;
      part.travel = 0;

      return;
    }

    const trackLength = axis === 'y' ? part.track.clientHeight : part.track.clientWidth;
    const style = getComputedStyle(part.thumb);
    const min = parseFloat(axis === 'y' ? style.minHeight : style.minWidth) || 0;
    const size = Math.max(min, Math.round((client / scroll) * trackLength));

    part.thumbSize = Math.min(size, trackLength);
    part.travel = Math.max(0, trackLength - part.thumbSize);
    part.thumb.style[axis === 'y' ? 'height' : 'width'] = `${part.thumbSize}px`;
  }

  /** Scroll progress 0–1 along an axis, RTL-aware for x (scrollLeft runs negative in RTL). */
  private progress(axis: Axis): number {
    const v = this.viewport;
    const max = axis === 'y' ? v.scrollHeight - v.clientHeight : v.scrollWidth - v.clientWidth;

    if (max <= 0) {
      return 0;
    }

    const pos = axis === 'y' ? v.scrollTop : Math.abs(v.scrollLeft);

    return Math.min(1, Math.max(0, pos / max));
  }

  private get rtl(): boolean {
    return getComputedStyle(this.viewport).direction === 'rtl';
  }

  private position(): void {
    const y = this.parts.y;
    const x = this.parts.x;

    y.thumb.style.transform = `translateY(${this.progress('y') * y.travel}px)`;

    const px = this.progress('x');

    x.thumb.style.transform = `translateX(${(this.rtl ? 1 - px : px) * x.travel}px)`;
  }

  private onScroll = (): void => {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => this.position());

    this.host.setAttribute('data-scrolling', '');

    if (this.idleTimer) {
      clearTimeout(this.idleTimer);
    }

    this.idleTimer = setTimeout(() => {
      this.host.removeAttribute('data-scrolling');
      this.idleTimer = null;
    }, this.options.idleDelay);
  };

  private onTrackWheel = (e: WheelEvent): void => {
    e.preventDefault();

    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.viewport.clientHeight : 1;

    this.viewport.scrollBy({ left: e.deltaX * unit, top: e.deltaY * unit });
  };

  private onTrackPointerDown(e: PointerEvent, axis: Axis): void {
    if (e.button !== 0 || this.options.visibility === 'never') {
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const part = this.parts[axis];

    if (e.target === part.thumb) {
      this.startDrag(e, axis);

      return;
    }

    // Track click: page toward the pointer.
    const rect = part.thumb.getBoundingClientRect();
    const pointer = axis === 'y' ? e.clientY : e.clientX;
    const before = axis === 'y' ? pointer < rect.top : pointer < rect.left;
    const page = (axis === 'y' ? this.viewport.clientHeight : this.viewport.clientWidth) * 0.9;
    // scrollLeft grows toward the visual right in both LTR and RTL, so one rule covers both.
    const delta = before ? -page : page;

    this.viewport.scrollBy({
      [axis === 'y' ? 'top' : 'left']: delta,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  private startDrag(e: PointerEvent, axis: Axis): void {
    const part = this.parts[axis];
    const v = this.viewport;
    const start = axis === 'y' ? e.clientY : e.clientX;
    const startScroll = axis === 'y' ? v.scrollTop : v.scrollLeft;
    const max = axis === 'y' ? v.scrollHeight - v.clientHeight : v.scrollWidth - v.clientWidth;
    const ratio = part.travel > 0 ? max / part.travel : 0;

    this.stopDrag?.();
    this.host.setAttribute('data-dragging', axis);
    part.track.setAttribute('data-dragging', '');

    this.stopDrag = startPointerTrack(e.pointerId, {
      onMove: move => {
        move.preventDefault();
        const delta = ((axis === 'y' ? move.clientY : move.clientX) - start) * ratio;

        if (axis === 'y') {
          v.scrollTop = startScroll + delta;
        } else {
          // Dragging right always moves the thumb right; in RTL scrollLeft is negative but
          // still increases toward the right, so the same delta applies.
          v.scrollLeft = startScroll + delta;
        }
      },
      onUp: () => {
        this.host.removeAttribute('data-dragging');
        part.track.removeAttribute('data-dragging');
        this.stopDrag?.();
        this.stopDrag = null;
      },
    });
  }
}
