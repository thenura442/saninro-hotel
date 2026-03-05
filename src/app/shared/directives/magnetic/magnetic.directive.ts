import { Directive, ElementRef, Input, OnInit, OnDestroy, PLATFORM_ID, Inject, NgZone, HostListener } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { BrowserService } from '../../../core/services/browser/browser.service';
import { BreakpointService } from '../../../core/services/breakpoint/breakpoint.service';

@Directive({
  selector: '[appMagnetic]'
})
export class MagneticDirective implements OnInit, OnDestroy {
  @Input('appMagnetic') strength: number = 0.3; // 0 to 1
  @Input() magneticScale: number = 1; // Scale on hover
  @Input() magneticDuration: number = 0.4;
  @Input() magneticEase: string = 'power2.out';
  @Input() magneticDisableOnMobile: boolean = true;

  private bounds: DOMRect | null = null;
  private isActive = false;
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

    // Disable on touch devices
    if (this.magneticDisableOnMobile && this.browserService.isTouchDevice()) {
      return;
    }

    // Skip if user prefers reduced motion
    if (this.browserService.prefersReducedMotion()) {
      return;
    }

    this.isActive = true;
    this.el.nativeElement.style.willChange = 'transform';
  }

  ngOnDestroy(): void {
    this.isActive = false;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (!this.isActive) return;
    
    this.bounds = this.el.nativeElement.getBoundingClientRect();
    
    if (this.magneticScale !== 1) {
      gsap.to(this.el.nativeElement, {
        scale: this.magneticScale,
        duration: this.magneticDuration,
        ease: this.magneticEase
      });
    }
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (!this.isActive || !this.bounds) return;

    this.ngZone.runOutsideAngular(() => {
      const { clientX, clientY } = event;
      const { left, top, width, height } = this.bounds!;

      // Calculate center of element
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      // Calculate distance from center
      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;

      // Apply magnetic pull
      const x = deltaX * this.strength;
      const y = deltaY * this.strength;

      gsap.to(this.el.nativeElement, {
        x,
        y,
        duration: this.magneticDuration,
        ease: this.magneticEase
      });
    });
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (!this.isActive) return;

    this.bounds = null;

    gsap.to(this.el.nativeElement, {
      x: 0,
      y: 0,
      scale: 1,
      duration: this.magneticDuration,
      ease: this.magneticEase
    });
  }
}