  import { Directive, ElementRef, Input, Output, EventEmitter, OnInit, OnDestroy, PLATFORM_ID, Inject, NgZone, Renderer2 } from '@angular/core';
  import { isPlatformBrowser } from '@angular/common';

  @Directive({
    selector: '[appLazyLoad]'
  })
  export class LazyLoadDirective implements OnInit, OnDestroy {
    @Input('appLazyLoad') src: string = '';
    @Input() lazySrcset: string = '';
    @Input() lazyPlaceholder: string = '';
    @Input() lazyThreshold: number = 0.1;
    @Input() lazyRootMargin: string = '50px 0px';
    @Input() lazyFadeIn: boolean = true;
    @Input() lazyFadeDuration: number = 0.5;

    @Output() lazyLoaded = new EventEmitter<void>();
    @Output() lazyError = new EventEmitter<Error>();

    private observer: IntersectionObserver | null = null;
    private isBrowser: boolean;

    constructor(
      private el: ElementRef<HTMLImageElement>,
      private renderer: Renderer2,
      private ngZone: NgZone,
      @Inject(PLATFORM_ID) private platformId: Object
    ) {
      this.isBrowser = isPlatformBrowser(this.platformId);
    }

    ngOnInit(): void {
      if (!this.isBrowser) {
        // For SSR, just set the src directly
        this.loadImage();
        return;
      }

      // Set placeholder if provided
      if (this.lazyPlaceholder) {
        this.renderer.setAttribute(this.el.nativeElement, 'src', this.lazyPlaceholder);
      }

      // Setup initial styles for fade-in
      if (this.lazyFadeIn) {
        this.renderer.setStyle(this.el.nativeElement, 'opacity', '0');
        this.renderer.setStyle(this.el.nativeElement, 'transition', `opacity ${this.lazyFadeDuration}s ease`);
      }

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
        this.observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                this.loadImage();
                this.observer?.unobserve(this.el.nativeElement);
              }
            });
          },
          {
            threshold: this.lazyThreshold,
            rootMargin: this.lazyRootMargin
          }
        );

        this.observer.observe(this.el.nativeElement);
      });
    }

    /**
     * Load the actual image
     */
    private loadImage(): void {
      const img = this.el.nativeElement;

      // Create a temporary image to preload
      const tempImg = new Image();

      tempImg.onload = () => {
        this.ngZone.run(() => {
          // Set the actual source
          this.renderer.setAttribute(img, 'src', this.src);

          if (this.lazySrcset) {
            this.renderer.setAttribute(img, 'srcset', this.lazySrcset);
          }

          // Add loaded class
          this.renderer.addClass(img, 'loaded');

          // Fade in
          if (this.lazyFadeIn && this.isBrowser) {
            this.renderer.setStyle(img, 'opacity', '1');
          }

          this.lazyLoaded.emit();
        });
      };

      tempImg.onerror = (error) => {
        this.ngZone.run(() => {
          this.renderer.addClass(img, 'error');
          this.lazyError.emit(new Error('Failed to load image'));
        });
      };

      // Start loading
      tempImg.src = this.src;
      if (this.lazySrcset) {
        tempImg.srcset = this.lazySrcset;
      }
    }
  }