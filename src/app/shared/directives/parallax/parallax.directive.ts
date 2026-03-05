import { Directive, ElementRef, Input, OnInit, OnDestroy, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserService } from '../../../core/services/browser/browser.service';
import { BreakpointService } from '../../../core/services/breakpoint/breakpoint.service';

export type ParallaxDirection = 'up' | 'down';

@Directive({
  selector: '[appParallax]'
})
export class ParallaxDirective implements OnInit, OnDestroy {
  @Input('appParallax') speed: number = 0.2; // 0 to 1, higher = more movement
  @Input() parallaxDirection: ParallaxDirection = 'up';
  @Input() parallaxStart: string = 'top bottom';
  @Input() parallaxEnd: string = 'bottom top';
  @Input() parallaxScrub: number | boolean = true;
  @Input() parallaxDisableOnMobile: boolean = true;

  private scrollTrigger: ScrollTrigger | null = null;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef<HTMLElement>,
    private browserService: BrowserService,
    private breakpointService: BreakpointService,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Skip on mobile if disabled
    if (this.parallaxDisableOnMobile && this.breakpointService.isMobile()) {
      return;
    }

    // Skip if user prefers reduced motion
    if (this.browserService.prefersReducedMotion()) {
      return;
    }

    this.setupParallax();
  }

  ngOnDestroy(): void {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
      this.scrollTrigger = null;
    }
  }

  /**
   * Setup parallax effect
   */
  private setupParallax(): void {
    this.ngZone.runOutsideAngular(() => {
      const element = this.el.nativeElement;
      const distance = this.calculateDistance();
      const yValue = this.parallaxDirection === 'up' ? -distance : distance;

      gsap.set(element, {
        willChange: 'transform'
      });

      this.scrollTrigger = ScrollTrigger.create({
        trigger: element,
        start: this.parallaxStart,
        end: this.parallaxEnd,
        scrub: typeof this.parallaxScrub === 'boolean' ? this.parallaxScrub : this.parallaxScrub,
        onUpdate: (self) => {
          const progress = self.progress;
          const y = yValue * progress;
          gsap.set(element, { y });
        }
      });
    });
  }

  /**
   * Calculate parallax distance based on speed
   */
  private calculateDistance(): number {
    // Speed of 0.2 = 20% of viewport height movement
    const viewportHeight = window.innerHeight;
    return viewportHeight * this.speed;
  }
}