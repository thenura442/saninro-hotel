import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

@Component({
  selector: 'app-offers-hero',
  imports: [RouterLink],
  templateUrl: './offers-hero.component.html',
  styleUrl: './offers-hero.component.scss'
})
export class OffersHeroComponent implements OnInit {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.initAnimations();
    }
  }

  private initAnimations(): void {
    gsap.from('.hero-content', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'power2.out',
      delay: 0.3
    });
  }
}