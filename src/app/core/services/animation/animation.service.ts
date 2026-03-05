import { Injectable, PLATFORM_ID, Inject, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

@Injectable({
  providedIn: 'root'
})
export class AnimationService {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
      this.configureGSAP();
    }
  }

  /**
   * Configure GSAP defaults
   */
  private configureGSAP(): void {
    gsap.config({
      nullTargetWarn: false
    });

    gsap.defaults({
      ease: 'power3.out',
      duration: 0.8
    });
  }

  /**
   * Run animation outside Angular zone for performance
   */
  animate(callback: () => void): void {
    if (!this.isBrowser) return;
    
    this.ngZone.runOutsideAngular(() => {
      callback();
    });
  }

  /**
   * Initialize hero animations after preloader completes
   * Used by Home page to animate hero section elements
   */
  initHeroAnimations(): void {
    if (!this.isBrowser) return;

    this.ngZone.runOutsideAngular(() => {
      const tl = gsap.timeline();

      // Animate nav
      tl.to('nav', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      })
      // Animate hero location
      .to('.hero-location', {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4')
      // Animate hero title
      .to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.4')
      // Animate hero description
      .to('.hero-desc', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.5')
      // Animate hero side
      .to('.hero-side', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4')
      // Animate hero badges
      .to('.hero-badge', {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out'
      }, '-=0.3')
      // Animate scroll indicator
      .to('.hero-scroll', {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.2');
    });
  }

  /**
   * Smooth scroll to element or position
   */
  scrollTo(target: string | number | HTMLElement, options: { duration?: number; offset?: number } = {}): void {
    if (!this.isBrowser) return;

    const { duration = 1, offset = 0 } = options;

    this.ngZone.runOutsideAngular(() => {
      gsap.to(window, {
        scrollTo: {
          y: target,
          offsetY: offset
        },
        duration,
        ease: 'power3.inOut'
      });
    });
  }

  /**
   * Fade in element
   */
  fadeIn(
    element: string | Element | Element[],
    options: {
      duration?: number;
      delay?: number;
      y?: number;
      x?: number;
      scale?: number;
      onComplete?: () => void;
    } = {}
  ): gsap.core.Tween | null {
    if (!this.isBrowser) return null;

    const {
      duration = 0.8,
      delay = 0,
      y = 30,
      x = 0,
      scale = 1,
      onComplete
    } = options;

    return gsap.fromTo(
      element,
      {
        opacity: 0,
        y,
        x,
        scale: scale !== 1 ? 0.95 : 1
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        delay,
        onComplete
      }
    );
  }

  /**
   * Fade out element
   */
  fadeOut(
    element: string | Element | Element[],
    options: {
      duration?: number;
      delay?: number;
      y?: number;
      onComplete?: () => void;
    } = {}
  ): gsap.core.Tween | null {
    if (!this.isBrowser) return null;

    const { duration = 0.5, delay = 0, y = -20, onComplete } = options;

    return gsap.to(element, {
      opacity: 0,
      y,
      duration,
      delay,
      onComplete
    });
  }

  /**
   * Stagger animation for multiple elements
   */
  staggerIn(
    elements: string | Element | Element[],
    options: {
      duration?: number;
      stagger?: number;
      y?: number;
      delay?: number;
      onComplete?: () => void;
    } = {}
  ): gsap.core.Tween | null {
    if (!this.isBrowser) return null;

    const {
      duration = 0.6,
      stagger = 0.1,
      y = 30,
      delay = 0,
      onComplete
    } = options;

    return gsap.fromTo(
      elements,
      {
        opacity: 0,
        y
      },
      {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        delay,
        onComplete
      }
    );
  }

  /**
   * Create scroll-triggered animation
   */
  scrollTrigger(
    element: string | Element,
    animation: gsap.TweenVars,
    triggerOptions: ScrollTrigger.Vars = {}
  ): gsap.core.Tween | null {
    if (!this.isBrowser) return null;

    const defaultTriggerOptions: ScrollTrigger.Vars = {
      trigger: element,
      start: 'top 80%',
      end: 'bottom 20%',
      toggleActions: 'play none none none',
      ...triggerOptions
    };

    return gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 30
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: defaultTriggerOptions,
        ...animation
      }
    );
  }

  /**
   * Batch scroll trigger for multiple elements
   */
  scrollTriggerBatch(
    elements: string | Element[],
    options: {
      y?: number;
      stagger?: number;
      start?: string;
    } = {}
  ): void {
    if (!this.isBrowser) return;

    const { y = 30, stagger = 0.1, start = 'top 85%' } = options;

    ScrollTrigger.batch(elements, {
      start,
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0, y },
          { opacity: 1, y: 0, stagger, duration: 0.6 }
        );
      },
      once: true
    });
  }

  /**
   * Parallax effect
   */
  parallax(
    element: string | Element,
    options: {
      y?: number | string;
      speed?: number;
      scrub?: boolean | number;
    } = {}
  ): gsap.core.Tween | null {
    if (!this.isBrowser) return null;

    const { y = '-20%', speed = 1, scrub = true } = options;

    return gsap.to(element, {
      y,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: typeof scrub === 'boolean' ? scrub : scrub * speed
      }
    });
  }

  /**
   * Text reveal animation (split by lines/words/chars)
   */
  textReveal(
    element: string | Element,
    options: {
      type?: 'lines' | 'words' | 'chars';
      stagger?: number;
      duration?: number;
      delay?: number;
    } = {}
  ): gsap.core.Timeline | null {
    if (!this.isBrowser) return null;

    const { type = 'lines', stagger = 0.05, duration = 0.6, delay = 0 } = options;

    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return null;

    const text = el.textContent || '';
    let splitElements: string[] = [];

    switch (type) {
      case 'chars':
        splitElements = text.split('');
        break;
      case 'words':
        splitElements = text.split(' ');
        break;
      case 'lines':
      default:
        splitElements = [text];
    }

    // Wrap each element in a span
    el.innerHTML = splitElements
      .map((item) => `<span class="split-item" style="display: inline-block; opacity: 0;">${item}${type === 'words' ? '&nbsp;' : ''}</span>`)
      .join('');

    const timeline = gsap.timeline({ delay });
    
    timeline.to(el.querySelectorAll('.split-item'), {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: 'power3.out'
    });

    return timeline;
  }

  /**
   * Create a fade-up animation with ScrollTrigger
   */
  createFadeUpAnimation(element: HTMLElement, delay: number = 0): void {
    if (!this.isBrowser) return;

    gsap.fromTo(element,
      {
        opacity: 0,
        y: 40
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * Create a staggered fade-up animation for multiple elements
   */
  createStaggeredFadeUp(elements: HTMLElement[], staggerDelay: number = 0.1): void {
    if (!this.isBrowser || !elements.length) return;

    gsap.fromTo(elements,
      {
        opacity: 0,
        y: 40
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: staggerDelay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: elements[0],
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * Animate a counter from 0 to target value
   */
  animateCounter(element: HTMLElement, targetValue: number, duration: number = 1.5): void {
    if (!this.isBrowser) return;

    const counter = { val: 0 };

    ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(counter, {
          val: targetValue,
          duration,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = Math.floor(counter.val).toString();
          },
          onComplete: () => {
            element.textContent = targetValue.toString();
          }
        });
      },
      once: true
    });
  }

  /**
   * Create a parallax effect on scroll (alternative method)
   */
  createParallax(element: HTMLElement, speed: number = 0.3): void {
    if (!this.isBrowser) return;

    gsap.to(element, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  /**
   * Create a reveal animation (clip-path based)
   */
  createRevealAnimation(element: HTMLElement, direction: 'up' | 'down' | 'left' | 'right' = 'up'): void {
    if (!this.isBrowser) return;

    const clipPaths: Record<string, { from: string; to: string }> = {
      up: {
        from: 'inset(100% 0% 0% 0%)',
        to: 'inset(0% 0% 0% 0%)'
      },
      down: {
        from: 'inset(0% 0% 100% 0%)',
        to: 'inset(0% 0% 0% 0%)'
      },
      left: {
        from: 'inset(0% 100% 0% 0%)',
        to: 'inset(0% 0% 0% 0%)'
      },
      right: {
        from: 'inset(0% 0% 0% 100%)',
        to: 'inset(0% 0% 0% 0%)'
      }
    };

    gsap.fromTo(element,
      { clipPath: clipPaths[direction].from },
      {
        clipPath: clipPaths[direction].to,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * Create a text split animation (word by word) - alternative to textReveal
   */
  createTextSplitAnimation(element: HTMLElement): void {
    if (!this.isBrowser) return;

    const text = element.textContent || '';
    const words = text.split(' ');
    
    element.innerHTML = words
      .map(word => `<span class="word" style="display: inline-block; overflow: hidden;"><span class="word-inner" style="display: inline-block;">${word}</span></span>`)
      .join(' ');

    const wordInners = element.querySelectorAll('.word-inner');

    gsap.fromTo(wordInners,
      { y: '100%' },
      {
        y: '0%',
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  /**
   * Create a timeline
   */
  timeline(options?: gsap.TimelineVars): gsap.core.Timeline | null {
    if (!this.isBrowser) return null;
    return gsap.timeline(options);
  }

  /**
   * Kill all ScrollTriggers (cleanup)
   */
  killAllScrollTriggers(): void {
    if (!this.isBrowser) return;
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }

  /**
   * Refresh ScrollTrigger (after DOM changes)
   */
  refreshScrollTrigger(): void {
    if (!this.isBrowser) return;
    ScrollTrigger.refresh();
  }

  /**
   * Kill specific animation
   */
  kill(animation: gsap.core.Tween | gsap.core.Timeline | null): void {
    if (animation) {
      animation.kill();
    }
  }

  /**
   * Check if browser supports reduced motion
   */
  prefersReducedMotion(): boolean {
    if (!this.isBrowser) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}