import { Directive, ElementRef, Input, OnInit, OnDestroy, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AnimationService } from '../../../core/services/animation/animation.service';
import { BrowserService } from '../../../core/services/browser/browser.service';

export type FadeDirection = 'up' | 'down' | 'left' | 'right' | 'none';

@Directive({
  selector: '[appFadeIn]'
})
export class FadeInDirective implements OnInit, OnDestroy {
  @Input('appFadeIn') direction: FadeDirection = 'up';
  @Input() fadeDelay: number = 0;
  @Input() fadeDuration: number = 0.8;
  @Input() fadeDistance: number = 30;
  @Input() fadeThreshold: number = 0.1;
  @Input() fadeOnce: boolean = true;
  @Input() fadeScale: boolean = false;
  @Input() fadeStagger: number = 0; // For parent containers

  private observer: IntersectionObserver | null = null;
  private hasAnimated = false;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef<HTMLElement>,
    private animationService: AnimationService,
    private browserService: BrowserService,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Skip animation if user prefers reduced motion
    if (this.browserService.prefersReducedMotion()) {
      this.el.nativeElement.style.opacity = '1';
      return;
    }

    this.setupInitialState();
    this.setupObserver();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }

  /**
   * Set initial hidden state
   */
  private setupInitialState(): void {
    const element = this.el.nativeElement;
    
    element.style.opacity = '0';
    element.style.transition = 'none';

    const { x, y } = this.getTranslateValues();
    element.style.transform = `translate(${x}px, ${y}px)${this.fadeScale ? ' scale(0.95)' : ''}`;
  }

  /**
   * Get translate values based on direction
   */
  private getTranslateValues(): { x: number; y: number } {
    switch (this.direction) {
      case 'up':
        return { x: 0, y: this.fadeDistance };
      case 'down':
        return { x: 0, y: -this.fadeDistance };
      case 'left':
        return { x: this.fadeDistance, y: 0 };
      case 'right':
        return { x: -this.fadeDistance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  }

  /**
   * Setup intersection observer
   */
  private setupObserver(): void {
    this.ngZone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (this.fadeOnce && this.hasAnimated) return;
              this.animate();
              this.hasAnimated = true;

              if (this.fadeOnce && this.observer) {
                this.observer.unobserve(this.el.nativeElement);
              }
            } else if (!this.fadeOnce && this.hasAnimated) {
              this.resetAnimation();
              this.hasAnimated = false;
            }
          });
        },
        {
          threshold: this.fadeThreshold,
          rootMargin: '0px 0px -50px 0px'
        }
      );

      this.observer.observe(this.el.nativeElement);
    });
  }

  /**
   * Run fade in animation
   */
  private animate(): void {
    this.animationService.animate(() => {
      this.animationService.fadeIn(this.el.nativeElement, {
        duration: this.fadeDuration,
        delay: this.fadeDelay,
        y: this.direction === 'up' ? this.fadeDistance : this.direction === 'down' ? -this.fadeDistance : 0,
        x: this.direction === 'left' ? this.fadeDistance : this.direction === 'right' ? -this.fadeDistance : 0,
        scale: this.fadeScale ? 0.95 : 1
      });
    });
  }

  /**
   * Reset animation (for non-once mode)
   */
  private resetAnimation(): void {
    this.setupInitialState();
  }
}