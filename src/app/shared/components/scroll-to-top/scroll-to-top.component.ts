import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, HostListener } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-scroll-to-top',
  imports: [],
  templateUrl: './scroll-to-top.component.html',
  styleUrl: './scroll-to-top.component.scss'
})
export class ScrollToTopComponent implements OnInit, OnDestroy {
  private isBrowser: boolean;
  isVisible = false;
  scrollProgress = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {}

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (!this.isBrowser) return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Show button after scrolling 400px
    this.isVisible = scrollTop > 400;
    
    // Calculate scroll progress (0-100)
    this.scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  }

  scrollToTop(): void {
    if (!this.isBrowser) return;

    gsap.to(window, {
      scrollTo: { y: 0 },
      duration: 1,
      ease: 'power3.inOut'
    });
  }

  getCircleOffset(): number {
    // Circle circumference = 2 * PI * radius
    // radius = 20 (from SVG)
    const circumference = 2 * Math.PI * 20;
    return circumference - (this.scrollProgress / 100) * circumference;
  }
}