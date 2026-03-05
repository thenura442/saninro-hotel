import { Directive, ElementRef, Input, Output, EventEmitter, OnInit, OnDestroy, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appViewport]'
})
export class ViewportDirective implements OnInit, OnDestroy {
  @Input() viewportThreshold: number = 0.1;
  @Input() viewportRootMargin: string = '0px';
  @Input() viewportOnce: boolean = true;

  @Output() viewportEnter = new EventEmitter<void>();
  @Output() viewportLeave = new EventEmitter<void>();
  @Output() viewportProgress = new EventEmitter<number>();

  private observer: IntersectionObserver | null = null;
  private hasEntered = false;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef<HTMLElement>,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;
    this.setupObserver();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }

  /**
   * Setup intersection observer
   */
  private setupObserver(): void {
    this.ngZone.runOutsideAngular(() => {
      // Create thresholds array for progress tracking
      const thresholds = Array.from({ length: 100 }, (_, i) => i / 100);
      thresholds.push(1);

      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            this.ngZone.run(() => {
              // Emit progress
              this.viewportProgress.emit(entry.intersectionRatio);

              if (entry.isIntersecting) {
                if (!this.hasEntered || !this.viewportOnce) {
                  this.viewportEnter.emit();
                  this.hasEntered = true;

                  if (this.viewportOnce) {
                    this.observer?.unobserve(this.el.nativeElement);
                  }
                }
              } else {
                if (this.hasEntered && !this.viewportOnce) {
                  this.viewportLeave.emit();
                }
              }
            });
          });
        },
        {
          threshold: this.viewportOnce ? this.viewportThreshold : thresholds,
          rootMargin: this.viewportRootMargin
        }
      );

      this.observer.observe(this.el.nativeElement);
    });
  }
}