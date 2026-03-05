import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { TasteHeroComponent } from './sections/taste-hero/taste-hero.component';
import { TasteStatsBarComponent } from './sections/taste-stats-bar/taste-stats-bar.component';
import { TasteDestinationFeatureComponent } from './sections/taste-destination-feature/taste-destination-feature.component';
import { TasteFirstBarComponent } from './sections/taste-first-bar/taste-first-bar.component';
import { TasteRooftopExperienceComponent } from './sections/taste-rooftop-experience/taste-rooftop-experience.component';
import { TasteDayNightSliderComponent } from './sections/taste-day-night-slider/taste-day-night-slider.component';
import { TasteMenuSectionComponent } from './sections/taste-menu-section/taste-menu-section.component';
import { TasteSignatureDishesComponent } from './sections/taste-signature-dishes/taste-signature-dishes.component';
import { TasteAtmosphereComponent } from './sections/taste-atmosphere/taste-atmosphere.component';
import { TasteReservationComponent } from './sections/taste-reservation/taste-reservation.component';

// Shared
import { SubtleDividerComponent } from '../../shared/components/subtle-divider/subtle-divider.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-taste',
  imports: [
    TasteHeroComponent,
    TasteStatsBarComponent,
    TasteDestinationFeatureComponent,
    TasteFirstBarComponent,
    TasteRooftopExperienceComponent,
    TasteDayNightSliderComponent,
    SubtleDividerComponent,
    TasteMenuSectionComponent,
    TasteSignatureDishesComponent,
    TasteAtmosphereComponent,
    TasteReservationComponent
  ],
  templateUrl: './taste.component.html',
  styleUrl: './taste.component.scss'
})
export class TasteComponent implements OnInit, OnDestroy {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private seoService: SeoService,
    private animationService: AnimationService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.seoService.update({
      title: 'Cloud 7 Rooftop Restaurant | Saninro Hotel Ragama',
      description: "Cloud 7 Rooftop - Ragama's first cocktail bar with 360° panoramic views. Experience elevated dining with Lotus Tower views, signature cocktails, and Sri Lankan fusion cuisine.",
      keywords: 'Cloud 7, rooftop restaurant Ragama, cocktail bar Sri Lanka, Lotus Tower views, fine dining Ragama'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}