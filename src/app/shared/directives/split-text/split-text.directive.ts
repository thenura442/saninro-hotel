import { Directive, ElementRef, Input, OnInit, OnDestroy, AfterViewInit, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserService } from '../../../core/services/browser/browser.service';

export type SplitType = 'chars' | 'words' | 'lines';

@Directive({
  selector: '[appSplitText]'
})
export class SplitTextDirective implements OnInit, AfterViewInit, OnDestroy {
  @Input('appSplitText') splitType: SplitType = 'words';
  @Input() splitDelay: number = 0;
  @Input() splitDuration: number = 0.6;
  @Input() splitStagger: number = 0.03;
  @Input() splitEase: string = 'power3.out';
  @Input() splitY: number = 20;
  @Input() splitRotation: number = 0;
  @Input() splitTrigger: boolean = true; // Use scroll trigger
  @Input() splitThreshold: string = 'top 80%';

  private originalHTML: string = '';
  private splitElements: HTMLElement[] = [];
  private timeline: gsap.core.Timeline | null = null;
  private scrollTrigger: ScrollTrigger | null = null;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef<HTMLElement>,
    private browserService: BrowserService,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Store original HTML for cleanup
    this.originalHTML = this.el.nativeElement.innerHTML;
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Skip if user prefers reduced motion
    if (this.browserService.prefersReducedMotion()) {
      return;
    }

    // Small delay to ensure content is rendered
    setTimeout(() => {
      this.splitText();
      this.setupAnimation();
    }, 50);
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  /**
   * Split text into elements
   */
  private splitText(): void {
    const element = this.el.nativeElement;
    const text = element.textContent || '';

    let parts: string[] = [];

    switch (this.splitType) {
      case 'chars':
        parts = text.split('');
        break;
      case 'words':
        parts = text.split(/\s+/).filter(word => word.length > 0);
        break;
      case 'lines':
        // For lines, we wrap the whole text and let CSS handle wrapping
        parts = [text];
        break;
    }

    // Clear element
    element.innerHTML = '';

    // Create wrapper spans
    parts.forEach((part, index) => {
      const wrapper = document.createElement('span');
      wrapper.className = 'split-wrapper';
      wrapper.style.display = 'inline-block';
      wrapper.style.overflow = 'hidden';
      wrapper.style.verticalAlign = 'top';

      const inner = document.createElement('span');
      inner.className = 'split-inner';
      inner.style.display = 'inline-block';
      inner.style.opacity = '0';
      inner.style.transform = `translateY(${this.splitY}px) rotate(${this.splitRotation}deg)`;
      inner.textContent = part;

      wrapper.appendChild(inner);
      element.appendChild(wrapper);

      // Add space after words (except last)
      if (this.splitType === 'words' && index < parts.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }

      this.splitElements.push(inner);
    });
  }

  /**
   * Setup animation
   */
  private setupAnimation(): void {
    this.ngZone.runOutsideAngular(() => {
      this.timeline = gsap.timeline({
        paused: true,
        delay: this.splitDelay
      });

      this.timeline.to(this.splitElements, {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: this.splitDuration,
        stagger: this.splitStagger,
        ease: this.splitEase
      });

      if (this.splitTrigger) {
        // Use scroll trigger
        this.scrollTrigger = ScrollTrigger.create({
          trigger: this.el.nativeElement,
          start: this.splitThreshold,
          onEnter: () => {
            this.timeline?.play();
          },
          once: true
        });
      } else {
        // Play immediately
        this.timeline.play();
      }
    });
  }

  /**
   * Cleanup
   */
  private cleanup(): void {
    if (this.timeline) {
      this.timeline.kill();
      this.timeline = null;
    }

    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
      this.scrollTrigger = null;
    }

    // Restore original HTML
    if (this.originalHTML && this.el.nativeElement) {
      this.el.nativeElement.innerHTML = this.originalHTML;
    }

    this.splitElements = [];
  }

  /**
   * Replay animation (public method)
   */
  replay(): void {
    if (this.timeline) {
      this.timeline.restart();
    }
  }
}