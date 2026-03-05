import { Component, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';

interface HeroStat {
  value: string;
  label: string;
}

@Component({
  selector: 'app-junction-hero',
  imports: [RouterLink],
  templateUrl: './junction-hero.component.html',
  styleUrl: './junction-hero.component.scss'
})
export class JunctionHeroComponent implements OnInit {
  private isBrowser: boolean;

  stats: HeroStat[] = [
    { value: '100m', label: 'To Ragama Station' },
    { value: '30+', label: 'Train Destinations' },
    { value: '24/7', label: 'Concierge Service' }
  ];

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