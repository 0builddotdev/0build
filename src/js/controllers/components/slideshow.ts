import EmblaCarousel, {
  type EmblaCarouselType,
  type EmblaOptionsType,
  type EmblaPluginType,
} from 'embla-carousel';
import Fade from 'embla-carousel-fade';
import { type PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { cleanEmptyStyle } from '$js/shared/base';
import { CarouselBase, type CarouselSlideEntry } from '../shared/carousel';

export type SlideshowAnimation = 'slide' | 'fade' | 'scale' | 'pull' | 'push';

interface PendingTransition {
  prevSlide: CarouselSlideEntry | null;
  detail: Record<string, unknown>;
  resolve?: (changed: boolean) => void;
}

@customElement('z-slideshow')
export class Slideshow extends CarouselBase {
  protected readonly eventPrefix = 'z-slideshow' as const;

  protected readonly itemAttr = 'data-slideshow-item' as const;

  protected readonly ignoreAttr = 'data-slideshow-ignore' as const;

  protected readonly listSelector = '.z-slideshow-items, [data-part="items"], [data-part="list"]';

  protected readonly navSelector = '.z-slideshow-nav, [data-part="nav"]';

  protected readonly defaultDuration = 450;

  protected readonly defaultEasing = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';

  @property({ type: String })
  animation: SlideshowAnimation = 'slide';

  @property({ type: String })
  ratio: string = '16:9';

  @property({ type: String, attribute: 'min-height' })
  'min-height': string = '';

  @property({ type: String, attribute: 'max-height' })
  'max-height': string = '';

  private embla: EmblaCarouselType | null = null;

  private boundViewport: HTMLElement | null = null;

  private boundList: HTMLElement | null = null;

  private slides: CarouselSlideEntry[] = [];

  private isTransitioning: boolean = false;

  private programmaticTargetIndex: number | null = null;

  private pendingTransition: PendingTransition | null = null;

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.teardownEmbla();
  }

  protected firstUpdated(changedProperties: PropertyValues): void {
    super.firstUpdated(changedProperties);
    this.initializeSlideshow();
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (!this.isInitialized) {
      return;
    }

    if (this.hasChanged(changedProperties, ['ratio', 'min-height', 'max-height'])) {
      if (this.boundViewport && this.boundList) {
        this.syncContainerSizing(this.boundViewport, this.boundList);
        this.embla?.reInit();
      }
    }

    if (
      this.hasChanged(changedProperties, [
        'animation',
        'finite',
        'no-drag',
        'duration',
        'velocity',
      ])
    ) {
      this.refresh();

      return;
    }

    if (changedProperties.has('active') && this.active >= 0 && this.active !== this.currentIndex) {
      void this.show(this.active, true);
    }
  }

  public refresh(): void {
    this.teardownEmbla();
    this.initializeSlideshow();
  }

  public async show(
    target: number | 'next' | 'previous' | 'first' | 'last' | string,
    animate: boolean = true,
  ): Promise<boolean> {
    const embla = this.embla;
    const list = this.boundList;

    if (!embla || !list || this.slides.length === 0) {
      return false;
    }

    const resolved = this.resolveTarget(target, embla);

    if (!resolved) {
      return false;
    }

    const { targetIndex, dir } = resolved;

    if (targetIndex === this.currentIndex) {
      embla.scrollTo(targetIndex, !animate || this.resolveEmblaDuration() === 0);
      this.syncStaticState();

      return true;
    }

    const previousIndex = this.currentIndex;
    const prevSlide = previousIndex >= 0 ? (this.slides[previousIndex] ?? null) : null;
    const nextSlide = this.slides[targetIndex] ?? null;

    if (!nextSlide) {
      return false;
    }

    const detail = this.createSlideDetail(targetIndex, previousIndex, nextSlide.el, {
      previousSlide: prevSlide?.el ?? null,
      value: nextSlide.value,
      dir,
    });

    if (
      !this.emit('before-change', detail, true) ||
      (prevSlide && !this.emit('before-hide', detail, true)) ||
      !this.emit('before-show', detail, true)
    ) {
      this._active = previousIndex;

      return false;
    }

    this.cancelPendingTransition(false);

    this.currentIndex = targetIndex;
    this._active = targetIndex;
    this.unwrapSlideTemplate(nextSlide.el, nextSlide.index);

    const instant = !animate || this.resolveEmblaDuration() === 0;

    this.isTransitioning = !instant;

    if (prevSlide) {
      this.emit('hide', detail);
    }

    this.emit('show', detail);
    this.emit('change', detail);

    if (instant) {
      this.programmaticTargetIndex = targetIndex;
      embla.scrollTo(targetIndex, true);
      this.programmaticTargetIndex = null;
      this.isTransitioning = false;
      this.clearTweenStyles();
      this.syncStaticState();
      this.emitSettled(prevSlide, detail);

      return true;
    }

    return new Promise<boolean>(resolve => {
      this.pendingTransition = { prevSlide, detail, resolve };
      this.programmaticTargetIndex = targetIndex;
      embla.scrollTo(targetIndex, false);
      this.programmaticTargetIndex = null;
      this.syncStaticState();

      const engine = embla.internalEngine();
      const willMove = Math.abs(engine.target.get() - engine.location.get()) >= 1;

      if (!willMove && this.pendingTransition?.resolve === resolve) {
        this.pendingTransition = null;
        this.isTransitioning = false;
        this.clearTweenStyles();
        this.syncStaticState();
        this.emitSettled(prevSlide, detail);
        resolve(true);
      }
    });
  }

  private initializeSlideshow(): void {
    const list = this.resolveList();

    if (!list) {
      this.isInitialized = true;

      return;
    }

    const viewport = this.ensureViewport(list);

    this.boundViewport = viewport;
    this.boundList = list;
    this.syncContainerSizing(viewport, list);

    const slides = this.resolveSlides(list);

    this.slides = slides;
    this.syncNavStructure(slides);

    if (slides.length === 0) {
      this.currentIndex = -1;
      this._active = -1;
      this.syncAriaAndControls(list, slides, -1, 0, null, {
        canPrev: false,
        canNext: false,
        canScroll: false,
      });
      this.isInitialized = true;

      return;
    }

    const initialIndex = this.resolveInitialIndex(slides);
    const plugins: EmblaPluginType[] =
      this.animation === 'fade' || this.animation === 'scale' ? [Fade()] : [];
    const options: EmblaOptionsType = {
      container: list,
      slides: slides.map(s => s.el),
      loop: !this.finite,
      align: 'start',
      containScroll: false,
      slidesToScroll: 1,
      direction: this.isRtl() ? 'rtl' : 'ltr',
      startIndex: initialIndex,
      duration: this.resolveEmblaDuration(),
      watchDrag: this.createEmblaWatchDrag(),
      watchResize: true,
      watchSlides: false,
    };

    const embla = EmblaCarousel(viewport, options, plugins);

    this.embla = embla;
    this.currentIndex = embla.selectedScrollSnap();
    this._active = this.currentIndex;
    this.isTransitioning = false;

    embla.on('pointerDown', this.handlePointerDown);
    embla.on('pointerUp', this.handlePointerUp);
    embla.on('scroll', this.handleEmblaScroll);
    embla.on('select', this.handleEmblaSelect);
    embla.on('settle', this.handleEmblaSettle);
    embla.on('reInit', this.handleEmblaReInit);

    this.clearTweenStyles();
    this.syncStaticState();
    this.isInitialized = true;

    if (this.autoplay) {
      this.startAutoplay();
    }
  }

  private teardownEmbla(): void {
    this.cancelPendingTransition(false);
    this.setDraggingState(this.boundList, false);
    this.isTransitioning = false;
    this.programmaticTargetIndex = null;
    this.clearTweenStyles();

    if (this.embla) {
      this.embla.destroy();
      this.embla = null;
    }

    this.boundViewport = null;
    this.boundList = null;
    this.slides = [];
  }

  private ensureViewport(list: HTMLElement): HTMLElement {
    const parent = list.parentElement;

    if (parent && parent.classList.contains('z-slideshow-viewport')) {
      return parent;
    }

    const viewport = document.createElement('div');

    viewport.className = 'z-slideshow-viewport';

    if (parent) {
      parent.insertBefore(viewport, list);
    } else {
      this.appendChild(viewport);
    }

    viewport.appendChild(list);

    return viewport;
  }

  private normalizeCssLength(raw: string): string {
    const trimmed = raw.trim();

    if (!trimmed) {
      return '';
    }

    if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
      return `${trimmed}px`;
    }

    return trimmed;
  }

  private syncContainerSizing(viewport: HTMLElement, list: HTMLElement): void {
    list.style.removeProperty('--z-slideshow-ratio');
    list.style.removeProperty('aspect-ratio');
    list.style.removeProperty('min-height');
    list.style.removeProperty('max-height');
    cleanEmptyStyle(list);

    const rawRatio = this.ratio.trim();

    if (rawRatio === 'false' || rawRatio === 'none') {
      viewport.style.removeProperty('--z-slideshow-ratio');
      viewport.style.aspectRatio = 'auto';
    } else if (rawRatio) {
      const normalized = rawRatio.replace(':', ' / ');

      viewport.style.setProperty('--z-slideshow-ratio', normalized);
      viewport.style.aspectRatio = normalized;
    } else {
      viewport.style.removeProperty('--z-slideshow-ratio');
      viewport.style.removeProperty('aspect-ratio');
    }

    const minH = this.normalizeCssLength(this['min-height']);
    const maxH = this.normalizeCssLength(this['max-height']);

    if (minH) {
      viewport.style.minHeight = minH;
    } else {
      viewport.style.removeProperty('min-height');
    }

    if (maxH) {
      viewport.style.maxHeight = maxH;
    } else {
      viewport.style.removeProperty('max-height');
    }

    cleanEmptyStyle(viewport);
  }

  private resolveInitialIndex(slides: CarouselSlideEntry[]): number {
    if (slides.length === 0) {
      return -1;
    }

    if (this.hasAttribute('active') && this.active >= 0) {
      return this.clampIndex(this.active, slides.length);
    }

    const preActive = slides.find(slide => this.hasClasses(slide.el, this.$cls.active));

    return preActive ? preActive.index : 0;
  }

  private clampIndex(rawIndex: number, count: number): number {
    if (count === 0) {
      return -1;
    }

    if (this.finite) {
      return Math.max(0, Math.min(rawIndex, count - 1));
    }

    return ((rawIndex % count) + count) % count;
  }

  private resolveTarget(
    target: number | 'next' | 'previous' | 'first' | 'last' | string,
    embla: EmblaCarouselType,
  ): { targetIndex: number; dir: 1 | -1 } | null {
    const count = this.slides.length;

    if (count === 0) {
      return null;
    }

    const current = this.currentIndex >= 0 ? this.currentIndex : 0;

    if (target === 'first') {
      return { targetIndex: 0, dir: current === 0 ? 1 : -1 };
    }

    if (target === 'last') {
      return { targetIndex: count - 1, dir: count - 1 >= current ? 1 : -1 };
    }

    if (target === 'next' || target === 'previous') {
      const step = target === 'next' ? 1 : -1;

      if (this.finite) {
        if (step > 0 && !embla.canScrollNext()) {
          return null;
        }

        if (step < 0 && !embla.canScrollPrev()) {
          return null;
        }
      }

      return {
        targetIndex: this.clampIndex(current + step, count),
        dir: step,
      };
    }

    let resolved: number | null = null;

    if (typeof target === 'number') {
      if (Number.isInteger(target)) {
        resolved = target;
      }
    } else {
      resolved = this.resolveCommandToIndex(target, this.slides);
    }

    if (resolved === null) {
      return null;
    }

    const targetIndex = this.clampIndex(resolved, count);

    return {
      targetIndex,
      dir: targetIndex >= current ? 1 : -1,
    };
  }

  private syncStaticState(): void {
    const embla = this.embla;
    const list = this.boundList;

    if (!embla || !list) {
      return;
    }

    const slides = this.slides;
    const activeIndex =
      this.currentIndex >= 0 && this.currentIndex < slides.length
        ? this.currentIndex
        : embla.selectedScrollSnap();
    const activeSet = new Set<number>(activeIndex >= 0 ? [activeIndex] : []);

    for (const slide of slides) {
      const isActive = activeSet.has(slide.index);

      if (isActive) {
        this.unwrapSlideTemplate(slide.el, slide.index);
      }

      this.toggleClasses(slide.el, this.$cls.active, isActive);
      slide.el.classList.toggle('z-transition-active', isActive && !this.isTransitioning);
      slide.el.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      slide.el.inert = !isActive;
    }

    this.syncSlideMedia(slides, activeSet);

    const canScroll =
      slides.length > 1 && (embla.canScrollPrev() || embla.canScrollNext());

    this.syncAriaAndControls(list, slides, activeIndex, Math.max(0, slides.length - 1), null, {
      canPrev: embla.canScrollPrev(),
      canNext: embla.canScrollNext(),
      canScroll,
    });
  }

  private clearTweenStyles(): void {
    for (const slide of this.slides) {
      slide.el.style.removeProperty('scale');
      slide.el.style.removeProperty('translate');
      slide.el.style.removeProperty('z-index');
      cleanEmptyStyle(slide.el);
    }
  }

  private applyScrollTweens(): void {
    const embla = this.embla;

    if (!embla || this.slides.length <= 1) {
      return;
    }

    if (this.animation === 'slide' || this.animation === 'fade') {
      return;
    }

    if (this.animation === 'scale') {
      for (const slide of this.slides) {
        const opacity = Number.parseFloat(slide.el.style.opacity || '1');

        if (Number.isFinite(opacity) && opacity > 0.001 && opacity < 0.999) {
          slide.el.style.scale = String(1 + 0.35 * (1 - opacity));
        } else {
          slide.el.style.removeProperty('scale');
          cleanEmptyStyle(slide.el);
        }
      }

      return;
    }

    const count = this.slides.length;
    const engine = embla.internalEngine();
    const progress = embla.scrollProgress();
    const snaps = embla.scrollSnapList();
    const isLoop = engine.slideLooper.canLoop();
    const loopPoints = isLoop ? engine.slideLooper.loopPoints : [];
    const span = isLoop ? count : count - 1;
    const rtlSign = this.isRtl() ? -1 : 1;

    snaps.forEach((snap, snapIdx) => {
      const slide = this.slides[snapIdx];

      if (!slide) {
        return;
      }

      let diffToTarget = snap - progress;

      if (isLoop) {
        for (const loopItem of loopPoints) {
          if (snapIdx !== loopItem.index) {
            continue;
          }

          const target = loopItem.target();

          if (target === 0) {
            continue;
          }

          const sign = Math.sign(target);

          if (sign === -1) {
            diffToTarget = snap - (1 + progress);
          } else if (sign === 1) {
            diffToTarget = snap + (1 - progress);
          }
        }
      }

      const d = diffToTarget * span;

      if (this.animation === 'push') {
        if (d > -1 && d < 0) {
          slide.el.style.translate = `${-d * 70 * rtlSign}% 0`;
          slide.el.style.zIndex = '1';
        } else if (d >= 0 && d < 1) {
          slide.el.style.removeProperty('translate');
          slide.el.style.zIndex = '2';
        } else {
          slide.el.style.removeProperty('translate');
          slide.el.style.removeProperty('z-index');
          cleanEmptyStyle(slide.el);
        }

        return;
      }

      if (this.animation === 'pull') {
        if (d > 0 && d < 1) {
          slide.el.style.translate = `${-d * 70 * rtlSign}% 0`;
          slide.el.style.zIndex = '1';
        } else if (d > -1 && d <= 0) {
          slide.el.style.removeProperty('translate');
          slide.el.style.zIndex = '2';
        } else {
          slide.el.style.removeProperty('translate');
          slide.el.style.removeProperty('z-index');
          cleanEmptyStyle(slide.el);
        }
      }
    });
  }

  private emitSettled(prevSlide: CarouselSlideEntry | null, detail: Record<string, unknown>): void {
    if (prevSlide) {
      this.emit('hidden', detail);
    }

    this.emit('shown', detail);
  }

  private cancelPendingTransition(result: boolean): void {
    const pending = this.pendingTransition;

    if (!pending) {
      return;
    }

    this.pendingTransition = null;
    pending.resolve?.(result);
  }

  private handlePointerDown = (): void => {
    this.setDraggingState(this.boundList, true);
  };

  private handlePointerUp = (): void => {
    this.setDraggingState(this.boundList, false);
  };

  private handleEmblaScroll = (): void => {
    this.applyScrollTweens();

    const embla = this.embla;

    if (!embla || !this.isTransitioning) {
      return;
    }

    const activeSlide = this.currentIndex >= 0 ? (this.slides[this.currentIndex] ?? null) : null;
    const isOpacityMode = this.animation === 'fade' || this.animation === 'scale';

    if (this.isEmblaVisuallySettled(embla, activeSlide?.el, isOpacityMode)) {
      this.isTransitioning = false;
      this.syncStaticState();
    }
  };

  private handleEmblaSelect = (): void => {
    const embla = this.embla;

    if (!embla) {
      return;
    }

    const selectedIndex = embla.selectedScrollSnap();

    if (this.programmaticTargetIndex === selectedIndex) {
      this.syncStaticState();

      return;
    }

    if (selectedIndex !== this.currentIndex) {
      const previousIndex = this.currentIndex;
      const prevSlide = previousIndex >= 0 ? (this.slides[previousIndex] ?? null) : null;
      const nextSlide = this.slides[selectedIndex] ?? null;

      if (nextSlide) {
        const dir: 1 | -1 = selectedIndex >= previousIndex ? 1 : -1;
        const detail = this.createSlideDetail(selectedIndex, previousIndex, nextSlide.el, {
          previousSlide: prevSlide?.el ?? null,
          value: nextSlide.value,
          dir,
        });

        this.currentIndex = selectedIndex;
        this._active = selectedIndex;
        this.unwrapSlideTemplate(nextSlide.el, nextSlide.index);
        this.isTransitioning = true;

        if (prevSlide) {
          this.emit('hide', detail);
        }

        this.emit('show', detail);
        this.emit('change', detail);

        this.cancelPendingTransition(true);
        this.pendingTransition = { prevSlide, detail };
      }
    }

    this.syncStaticState();
  };

  private handleEmblaSettle = (): void => {
    this.isTransitioning = false;
    this.clearTweenStyles();
    this.syncStaticState();

    const pending = this.pendingTransition;

    if (pending) {
      this.pendingTransition = null;
      this.emitSettled(pending.prevSlide, pending.detail);
      pending.resolve?.(true);
    }
  };

  private handleEmblaReInit = (): void => {
    const embla = this.embla;

    if (!embla) {
      return;
    }

    this.currentIndex = embla.selectedScrollSnap();
    this._active = this.currentIndex;
    this.isTransitioning = false;
    this.clearTweenStyles();
    this.applyScrollTweens();
    this.syncStaticState();
  };
}
