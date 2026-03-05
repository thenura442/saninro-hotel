import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { OffersHeroComponent } from './sections/offers-hero/offers-hero.component';
import { OffersFilterComponent } from './sections/offers-filter/offers-filter.component';
import { OffersGridComponent } from './sections/offers-grid/offers-grid.component';
import { OffersFeaturedComponent } from './sections/offers-featured/offers-featured.component';
import { OffersSeasonalBannerComponent } from './sections/offers-seasonal-banner/offers-seasonal-banner.component';
import { OffersNewsletterComponent } from './sections/offers-newsletter/offers-newsletter.component';
import { OffersTermsComponent } from './sections/offers-terms/offers-terms.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-offers',
  imports: [
    OffersHeroComponent,
    OffersFilterComponent,
    OffersGridComponent,
    OffersFeaturedComponent,
    OffersSeasonalBannerComponent,
    OffersNewsletterComponent,
    OffersTermsComponent
  ],
  templateUrl: './offers.component.html',
  styleUrl: './offers.component.scss'
})
export class OffersComponent implements OnInit, OnDestroy {
  private isBrowser: boolean;
  activeFilter = signal<string>('all');

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private seoService: SeoService,
    private animationService: AnimationService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.seoService.update({
      title: 'Special Offers & Packages | Saninro Hotel Ragama',
      description: 'Exclusive offers at Saninro Hotel Ragama. Transit packages, weekend getaways, pool day passes, wedding packages, and seasonal promotions.',
      keywords: 'hotel offers Ragama, special packages, weekend getaway Sri Lanka, pool day pass, wedding packages'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }

  onFilterChange(filter: string): void {
    this.activeFilter.set(filter);
  }
}