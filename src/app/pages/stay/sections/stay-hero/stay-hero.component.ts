import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';

@Component({
  selector: 'app-stay-hero',
  imports: [],
  templateUrl: './stay-hero.component.html',
  styleUrl: './stay-hero.component.scss'
})
export class StayHeroComponent implements OnInit, OnDestroy {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.initAnimations();
    }
  }

  ngOnDestroy(): void {}

  private initAnimations(): void {
    gsap.from('.page-hero-content', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.2
    });
  }
}