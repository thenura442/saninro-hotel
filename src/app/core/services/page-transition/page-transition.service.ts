import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationStart, NavigationEnd } from '@angular/router';
import { gsap } from 'gsap';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PageTransitionService {
  private isBrowser: boolean;
  private isTransitioning = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      this.initRouterEvents();
    }
  }

  private initRouterEvents(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationStart))
      .subscribe(() => {
        if (!this.isTransitioning) {
          this.playExitAnimation();
        }
      });

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.playEnterAnimation();
        window.scrollTo(0, 0);
      });
  }

  private playExitAnimation(): void {
    this.isTransitioning = true;

    const transitionOverlay = document.querySelector('.page-transition-overlay');
    if (!transitionOverlay) return;

    gsap.set(transitionOverlay, { display: 'flex' });

    gsap.fromTo(transitionOverlay,
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 0.5,
        ease: 'power3.inOut'
      }
    );

    gsap.fromTo('.page-transition-logo',
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        delay: 0.3,
        ease: 'power2.out'
      }
    );
  }

  private playEnterAnimation(): void {
    const transitionOverlay = document.querySelector('.page-transition-overlay');
    if (!transitionOverlay) {
      this.isTransitioning = false;
      return;
    }

    gsap.to('.page-transition-logo', {
      opacity: 0,
      scale: 0.8,
      duration: 0.2,
      ease: 'power2.in'
    });

    gsap.to(transitionOverlay, {
      yPercent: -100,
      duration: 0.5,
      delay: 0.2,
      ease: 'power3.inOut',
      onComplete: () => {
        gsap.set(transitionOverlay, { display: 'none', yPercent: 100 });
        this.isTransitioning = false;
        this.animatePageContent();
      }
    });
  }

  private animatePageContent(): void {
    // Animate main content on page enter
    gsap.fromTo('main > *:first-child',
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' }
    );
  }

  /**
   * Manual trigger for page transition (if needed)
   */
  triggerTransition(url: string): void {
    if (!this.isBrowser || this.isTransitioning) return;

    this.playExitAnimation();

    setTimeout(() => {
      this.router.navigateByUrl(url);
    }, 500);
  }
}