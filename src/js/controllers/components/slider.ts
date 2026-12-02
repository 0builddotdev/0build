import EmblaCarousel, { type EmblaCarouselType, type EmblaOptionsType } from 'embla-carousel';
import { type PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { CarouselBase, type CarouselSlideEntry } from '../shared/carousel';

interface PendingTransition {
  prevSlide: CarouselSlideEntry | null;
  detail: Record<string, unknown>;
  resolve?: (changed: boolean) => void;
}

@customElement('z-slider')
export class Slider extends CarouselBase {
  protected readonly eventPrefix = 'z-slider' as const;

  protected readonly itemAttr = 'data-slider-item' as const;

  protected readonly ignoreAttr = 'data-slider-ignore' as const;

  protected readonly listSelector = '.z-slider-items, [data-part="items"], [data-part="list"]';

  protected readonly navSelector = '.z-slider-nav, [data-part="nav"]';

  protected readonly defaultDuration = 350;

  protected readonly defaultEasing = 'cubic-bezier(0.16, 1, 0.3, 1)';

  @property({ type: Boolean })
  sets: boolean = false;

  @property({ type: Boolean })
  center: boolean = false;

  @property({ type: String, attribute: 'active-mode' })
  'active-mode': 'all' | 'first' = 'all';

  private embla: EmblaCarouselType | null = null;

  private boundList: HTMLElement | null = null;

  private slides: CarouselSlideEntry[] = [];

  private isTransitioning: boolean = false;

  private programmaticTargetSnap: number | null = null;

  private pendingTransition: PendingTransition | null = null;

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.teardownEmbla();
  }

  protected firstUpdated(changedProperties: PropertyValues): void {
    super.firstUpdated(changedProperties);
    this.initializeSlider();
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (!this.isInitialized) {
      return;
    }

    if (
      this.hasChanged(changedProperties, [
        'finite',
        'sets',
        'center',
        'active-mode',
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
    this.initializeSlider();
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

    const { targetSnap, targetIndex, dir } = resolved;
    const currentSnap = embla.selectedScrollSnap();

    if (targetSnap === currentSnap && targetIndex === this.currentIndex) {
      embla.scrollTo(targetSnap, !animate || this.resolveEmblaDuration() === 0);
      this.syncVisualState();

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
      this.programmaticTargetSnap = targetSnap;
      embla.scrollTo(targetSnap, true);
      this.programmaticTargetSnap = null;
      this.isTransitioning = false;
      this.syncVisualState();
      this.emitSettled(prevSlide, detail);

      return true;
    }

    return new Promise<boolean>(resolve => {
      this.pendingTransition = { prevSlide, detail, resolve };
      this.programmaticTargetSnap = targetSnap;
      embla.scrollTo(targetSnap, false);
      this.programmaticTargetSnap = null;
      this.syncVisualState();

      const engine = embla.internalEngine();
      const willMove = Math.abs(engine.target.get() - engine.location.get()) >= 1;

      if (!willMove && this.pendingTransition?.resolve === resolve) {
        this.pendingTransition = null;
        this.isTransitioning = false;
        this.syncVisualState();
        this.emitSettled(prevSlide, detail);
        resolve(true);
      }
    });
  }

  private initializeSlider(): void {
    const list = this.resolveList();

    if (!list) {
      this.isInitialized = true;

      return;
    }

    const slides = this.resolveSlides(list);

    this.boundList = list;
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

    const viewport = list.parentElement ?? this;
    const initialSlideIndex = this.resolveInitialSlideIndex(slides);
    const options: EmblaOptionsType = {
      container: list,
      slides: slides.map(s => s.el),
      loop: !this.finite,
      align: this.center ? 'center' : 'start',
      containScroll: this.finite && !this.center ? 'trimSnaps' : false,
      slidesToScroll: this.sets ? 'auto' : 1,
      direction: this.isRtl() ? 'rtl' : 'ltr',
      startIndex: 0,
      duration: this.resolveEmblaDuration(),
      watchDrag: this.createEmblaWatchDrag(),
      watchResize: true,
      watchSlides: false,
    };

    const embla = EmblaCarousel(viewport, options);

    this.embla = embla;

    if (initialSlideIndex > 0) {
      const initialSnap = this.snapIndexForSlide(embla, initialSlideIndex);

      if (initialSnap > 0) {
        embla.scrollTo(initialSnap, true);
      }
    }

    this.currentIndex = this.anchorForSnap(embla, embla.selectedScrollSnap());
    this._active = this.currentIndex;

    embla.on('pointerDown', this.handlePointerDown);
    embla.on('pointerUp', this.handlePointerUp);
    embla.on('scroll', this.handleEmblaScroll);
    embla.on('select', this.handleEmblaSelect);
    embla.on('settle', this.handleEmblaSettle);
    embla.on('reInit', this.handleEmblaReInit);
    embla.on('slidesInView', this.handleSlidesInView);

    this.isTransitioning = false;
    this.syncVisualState();
    this.isInitialized = true;

    if (this.autoplay) {
      this.startAutoplay();
    }
  }

  private teardownEmbla(): void {
    this.cancelPendingTransition(false);
    this.setDraggingState(this.boundList, false);
    this.isTransitioning = false;
    this.programmaticTargetSnap = null;

    if (this.embla) {
      this.embla.destroy();
      this.embla = null;
    }

    this.boundList = null;
    this.slides = [];
  }

  private resolveInitialSlideIndex(slides: CarouselSlideEntry[]): number {
    if (slides.length === 0) {
      return -1;
    }

    if (this.hasAttribute('active') && this.active >= 0) {
      return Math.min(this.active, slides.length - 1);
    }

    const preActive = slides.find(slide => this.hasClasses(slide.el, this.$cls.active));

    return preActive ? preActive.index : 0;
  }

  private getSnapAnchors(embla: EmblaCarouselType): number[] {
    const registry = embla.internalEngine().slideRegistry;

    return registry.map((group, snapIdx) => {
      if (!group || group.length === 0) {
        return Math.min(snapIdx, Math.max(0, this.slides.length - 1));
      }

      if (this.sets && this.center) {
        return group[Math.floor(group.length / 2)] ?? group[0];
      }

      return group[0];
    });
  }

  private anchorForSnap(embla: EmblaCarouselType, snapIdx: number): number {
    const anchors = this.getSnapAnchors(embla);

    return anchors[snapIdx] ?? Math.min(Math.max(0, snapIdx), Math.max(0, this.slides.length - 1));
  }

  private snapIndexForSlide(embla: EmblaCarouselType, slideIndex: number): number {
    const registry = embla.internalEngine().slideRegistry;
    const direct = registry.findIndex(group => group.includes(slideIndex));

    if (direct !== -1) {
      return direct;
    }

    const anchors = this.getSnapAnchors(embla);
    let bestSnap = 0;
    let bestDist = Infinity;

    anchors.forEach((anchor, idx) => {
      const dist = Math.abs(anchor - slideIndex);

      if (dist < bestDist) {
        bestDist = dist;
        bestSnap = idx;
      }
    });

    return bestSnap;
  }

  private resolveTarget(
    target: number | 'next' | 'previous' | 'first' | 'last' | string,
    embla: EmblaCarouselType,
  ): { targetSnap: number; targetIndex: number; dir: 1 | -1 } | null {
    const snapCount = embla.scrollSnapList().length;
    const slideCount = this.slides.length;

    if (snapCount === 0 || slideCount === 0) {
      return null;
    }

    const currentSnap = embla.selectedScrollSnap();

    if (target === 'first') {
      return {
        targetSnap: 0,
        targetIndex: this.anchorForSnap(embla, 0),
        dir: currentSnap === 0 ? 1 : -1,
      };
    }

    if (target === 'last') {
      const lastSnap = snapCount - 1;

      return {
        targetSnap: lastSnap,
        targetIndex: this.anchorForSnap(embla, lastSnap),
        dir: lastSnap >= currentSnap ? 1 : -1,
      };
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

      const targetSnap = (currentSnap + step + snapCount) % snapCount;

      return {
        targetSnap,
        targetIndex: this.anchorForSnap(embla, targetSnap),
        dir: step,
      };
    }

    let resolvedSlide: number | null = null;

    if (typeof target === 'number') {
      if (Number.isInteger(target)) {
        resolvedSlide = this.finite
          ? Math.max(0, Math.min(target, slideCount - 1))
          : ((target % slideCount) + slideCount) % slideCount;
      }
    } else {
      resolvedSlide = this.resolveCommandToIndex(target, this.slides);
    }

    if (resolvedSlide === null) {
      return null;
    }

    const targetSnap = this.snapIndexForSlide(embla, resolvedSlide);
    const targetIndex = this.sets ? this.anchorForSnap(embla, targetSnap) : resolvedSlide;

    return {
      targetSnap,
      targetIndex,
      dir: targetIndex >= (this.currentIndex >= 0 ? this.currentIndex : 0) ? 1 : -1,
    };
  }

  private syncVisualState(): void {
    const embla = this.embla;
    const list = this.boundList;

    if (!embla || !list) {
      return;
    }

    const slides = this.slides;
    const anchors = this.getSnapAnchors(embla);
    const selectedSnap = embla.selectedScrollSnap();
    const activeIndex =
      this.currentIndex >= 0 && this.currentIndex < slides.length
        ? this.currentIndex
        : (anchors[selectedSnap] ?? 0);

    const inViewRaw = embla.slidesInView();
    const inViewSet = new Set<number>(inViewRaw.length > 0 ? inViewRaw : [activeIndex]);
    const activeSet =
      this['active-mode'] === 'first' ? new Set<number>([activeIndex]) : inViewSet;

    for (const slide of slides) {
      const isInView = inViewSet.has(slide.index);
      const isActive = activeSet.has(slide.index);

      if (isInView) {
        this.unwrapSlideTemplate(slide.el, slide.index);
      }

      this.toggleClasses(slide.el, this.$cls.active, isActive);
      slide.el.classList.toggle('z-transition-active', isActive && !this.isTransitioning);
      slide.el.setAttribute('aria-hidden', isInView ? 'false' : 'true');
      slide.el.inert = !isInView;
    }

    this.syncSlideMedia(slides, activeSet);

    const canScroll =
      embla.scrollSnapList().length > 1 && (embla.canScrollPrev() || embla.canScrollNext());
    const allowedNavIndices = this.sets ? new Set(anchors) : null;
    const maxIndex = !canScroll
      ? 0
      : this.finite && anchors.length > 0
        ? anchors[anchors.length - 1]
        : Math.max(0, slides.length - 1);

    this.syncAriaAndControls(list, slides, activeIndex, maxIndex, allowedNavIndices, {
      canPrev: embla.canScrollPrev(),
      canNext: embla.canScrollNext(),
      canScroll,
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
    const embla = this.embla;

    if (!embla || !this.isTransitioning) {
      return;
    }

    if (this.isEmblaVisuallySettled(embla)) {
      this.isTransitioning = false;
      this.syncVisualState();
    }
  };

  private handleEmblaSelect = (): void => {
    const embla = this.embla;

    if (!embla) {
      return;
    }

    const selectedSnap = embla.selectedScrollSnap();

    if (this.programmaticTargetSnap === selectedSnap) {
      this.syncVisualState();

      return;
    }

    const newIndex = this.anchorForSnap(embla, selectedSnap);

    if (newIndex !== this.currentIndex) {
      const previousIndex = this.currentIndex;
      const prevSlide = previousIndex >= 0 ? (this.slides[previousIndex] ?? null) : null;
      const nextSlide = this.slides[newIndex] ?? null;

      if (nextSlide) {
        const dir: 1 | -1 = newIndex >= previousIndex ? 1 : -1;
        const detail = this.createSlideDetail(newIndex, previousIndex, nextSlide.el, {
          previousSlide: prevSlide?.el ?? null,
          value: nextSlide.value,
          dir,
        });

        this.currentIndex = newIndex;
        this._active = newIndex;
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

    this.syncVisualState();
  };

  private handleEmblaSettle = (): void => {
    this.isTransitioning = false;
    this.syncVisualState();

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

    this.currentIndex = this.anchorForSnap(embla, embla.selectedScrollSnap());
    this._active = this.currentIndex;
    this.isTransitioning = false;
    this.syncVisualState();
  };

  private handleSlidesInView = (): void => {
    this.syncVisualState();
  };
}
