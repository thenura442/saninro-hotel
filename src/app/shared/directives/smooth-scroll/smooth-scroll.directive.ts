import { Directive, ElementRef, Input, HostListener, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

@Directive({
  selector: '[appSmoothScroll]',
  standalone: true
})
export class SmoothScrollDirective {
  @Input('appSmoothScroll') targetId: string = '';
  @Input() scrollOffset: number = 80; // Offset for fixed header
  @Input() scrollDuration: number = 1;

  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private el: ElementRef
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollToPlugin);
    }
  }

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    if (!this.isBrowser || !this.targetId) return;

    event.preventDefault();

    const targetElement = document.getElementById(this.targetId);
    if (!targetElement) {
      console.warn(`Smooth scroll target not found: #${this.targetId}`);
      return;
    }

    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - this.scrollOffset;

    gsap.to(window, {
      scrollTo: { y: targetPosition },
      duration: this.scrollDuration,
      ease: 'power3.inOut'
    });
  }
}