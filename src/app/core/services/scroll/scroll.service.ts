import { Injectable, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable, fromEvent } from 'rxjs';
import { throttleTime, map, distinctUntilChanged } from 'rxjs/operators';

export interface ScrollState {
  position: number;
  direction: 'up' | 'down' | null;
  isAtTop: boolean;
  isAtBottom: boolean;
  progress: number;
}

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private isBrowser: boolean;
  private lastScrollPosition = 0;

  private scrollState = new BehaviorSubject<ScrollState>({
    position: 0,
    direction: null,
    isAtTop: true,
    isAtBottom: false,
    progress: 0
  });

  scrollState$: Observable<ScrollState> = this.scrollState.asObservable();

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.initScrollListener();
    }
  }

  /**
   * Initialize scroll event listener
   */
  private initScrollListener(): void {
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'scroll', { passive: true })
        .pipe(
          throttleTime(16), // ~60fps
          map(() => this.getScrollState()),
          distinctUntilChanged((prev, curr) => 
            prev.position === curr.position && 
            prev.direction === curr.direction
          )
        )
        .subscribe((state) => {
          this.scrollState.next(state);
        });
    });
  }

  /**
   * Get current scroll state
   */
  private getScrollState(): ScrollState {
    const position = window.scrollY || document.documentElement.scrollTop;
    const direction = position > this.lastScrollPosition ? 'down' : 'up';
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? position / maxScroll : 0;

    this.lastScrollPosition = position;

    return {
      position,
      direction: position === this.lastScrollPosition ? null : direction,
      isAtTop: position <= 0,
      isAtBottom: position >= maxScroll - 10,
      progress: Math.min(1, Math.max(0, progress))
    };
  }

  /**
   * Get current scroll position
   */
  getScrollPosition(): number {
    if (!this.isBrowser) return 0;
    return window.scrollY || document.documentElement.scrollTop;
  }

  /**
   * Scroll to top
   */
  scrollToTop(smooth = true): void {
    if (!this.isBrowser) return;
    
    window.scrollTo({
      top: 0,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  /**
   * Scroll to element
   */
  scrollToElement(
    element: string | Element,
    options: {
      offset?: number;
      smooth?: boolean;
    } = {}
  ): void {
    if (!this.isBrowser) return;

    const { offset = 0, smooth = true } = options;

    const el = typeof element === 'string' 
      ? document.querySelector(element) 
      : element;

    if (!el) return;

    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  /**
   * Scroll to position
   */
  scrollToPosition(position: number, smooth = true): void {
    if (!this.isBrowser) return;
    
    window.scrollTo({
      top: position,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  /**
   * Lock scroll (for modals, etc.)
   */
  lockScroll(): void {
    if (!this.isBrowser) return;
    
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }

  /**
   * Unlock scroll
   */
  unlockScroll(): void {
    if (!this.isBrowser) return;
    
    const scrollY = document.body.style.top;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
  }

  /**
   * Check if element is in viewport
   */
  isInViewport(element: Element, threshold = 0): boolean {
    if (!this.isBrowser) return false;

    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    return (
      rect.top <= windowHeight - threshold &&
      rect.bottom >= threshold
    );
  }

  /**
   * Get element visibility percentage
   */
  getVisibilityPercentage(element: Element): number {
    if (!this.isBrowser) return 0;

    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const elementHeight = rect.height;

    if (rect.bottom < 0 || rect.top > windowHeight) {
      return 0;
    }

    const visibleTop = Math.max(0, rect.top);
    const visibleBottom = Math.min(windowHeight, rect.bottom);
    const visibleHeight = visibleBottom - visibleTop;

    return (visibleHeight / elementHeight) * 100;
  }
}