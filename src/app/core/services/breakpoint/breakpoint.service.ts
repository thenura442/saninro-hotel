import { Injectable, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable, fromEvent } from 'rxjs';
import { debounceTime, map, distinctUntilChanged } from 'rxjs/operators';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'large';

export interface BreakpointState {
  current: Breakpoint;
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLarge: boolean;
  isTouchDevice: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class BreakpointService {
  private isBrowser: boolean;

  // Breakpoint values (must match _variables.scss)
  private readonly BREAKPOINTS = {
    mobile: 0,
    tablet: 768,
    desktop: 1024,
    large: 1200
  };

  private breakpointState = new BehaviorSubject<BreakpointState>(
    this.getInitialState()
  );

  breakpointState$: Observable<BreakpointState> = this.breakpointState.asObservable();

  // Convenience observables
  isMobile$: Observable<boolean> = this.breakpointState$.pipe(
    map((state) => state.isMobile),
    distinctUntilChanged()
  );

  isTablet$: Observable<boolean> = this.breakpointState$.pipe(
    map((state) => state.isTablet),
    distinctUntilChanged()
  );

  isDesktop$: Observable<boolean> = this.breakpointState$.pipe(
    map((state) => state.isDesktop),
    distinctUntilChanged()
  );

  currentBreakpoint$: Observable<Breakpoint> = this.breakpointState$.pipe(
    map((state) => state.current),
    distinctUntilChanged()
  );

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.initResizeListener();
    }
  }

  /**
   * Get initial state
   */
  private getInitialState(): BreakpointState {
    if (!this.isBrowser) {
      // Default to desktop for SSR
      return {
        current: 'desktop',
        width: 1200,
        height: 800,
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isLarge: false,
        isTouchDevice: false
      };
    }

    return this.calculateState();
  }

  /**
   * Calculate current state
   */
  private calculateState(): BreakpointState {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const current = this.getBreakpoint(width);

    return {
      current,
      width,
      height,
      isMobile: current === 'mobile',
      isTablet: current === 'tablet',
      isDesktop: current === 'desktop' || current === 'large',
      isLarge: current === 'large',
      isTouchDevice: this.checkTouchDevice()
    };
  }

  /**
   * Get breakpoint from width
   */
  private getBreakpoint(width: number): Breakpoint {
    if (width >= this.BREAKPOINTS.large) return 'large';
    if (width >= this.BREAKPOINTS.desktop) return 'desktop';
    if (width >= this.BREAKPOINTS.tablet) return 'tablet';
    return 'mobile';
  }

  /**
   * Check if device supports touch
   */
  private checkTouchDevice(): boolean {
    if (!this.isBrowser) return false;
    
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      (navigator as any).msMaxTouchPoints > 0
    );
  }

  /**
   * Initialize resize listener
   */
  private initResizeListener(): void {
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'resize', { passive: true })
        .pipe(
          debounceTime(100),
          map(() => this.calculateState()),
          distinctUntilChanged((prev, curr) => 
            prev.current === curr.current &&
            prev.width === curr.width
          )
        )
        .subscribe((state) => {
          this.ngZone.run(() => {
            this.breakpointState.next(state);
          });
        });
    });
  }

  /**
   * Get current breakpoint synchronously
   */
  getCurrentBreakpoint(): Breakpoint {
    return this.breakpointState.value.current;
  }

  /**
   * Check if current width matches breakpoint
   */
  isBreakpoint(breakpoint: Breakpoint): boolean {
    return this.breakpointState.value.current === breakpoint;
  }

  /**
   * Check if width is at least breakpoint
   */
  isAtLeast(breakpoint: Breakpoint): boolean {
    const currentWidth = this.breakpointState.value.width;
    return currentWidth >= this.BREAKPOINTS[breakpoint];
  }

  /**
   * Check if width is at most breakpoint
   */
  isAtMost(breakpoint: Breakpoint): boolean {
    const currentWidth = this.breakpointState.value.width;
    const nextBreakpoint = this.getNextBreakpoint(breakpoint);
    return currentWidth < (nextBreakpoint ? this.BREAKPOINTS[nextBreakpoint] : Infinity);
  }

  /**
   * Get next breakpoint
   */
  private getNextBreakpoint(breakpoint: Breakpoint): Breakpoint | null {
    const order: Breakpoint[] = ['mobile', 'tablet', 'desktop', 'large'];
    const index = order.indexOf(breakpoint);
    return index < order.length - 1 ? order[index + 1] : null;
  }

  /**
   * Check if mobile
   */
  isMobile(): boolean {
    return this.breakpointState.value.isMobile;
  }

  /**
   * Check if tablet
   */
  isTablet(): boolean {
    return this.breakpointState.value.isTablet;
  }

  /**
   * Check if desktop (includes large)
   */
  isDesktop(): boolean {
    return this.breakpointState.value.isDesktop;
  }

  /**
   * Check if touch device
   */
  isTouchDevice(): boolean {
    return this.breakpointState.value.isTouchDevice;
  }

  /**
   * Get viewport dimensions
   */
  getViewport(): { width: number; height: number } {
    return {
      width: this.breakpointState.value.width,
      height: this.breakpointState.value.height
    };
  }
}