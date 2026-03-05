import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { CelebrateHeroComponent } from './sections/celebrate-hero/celebrate-hero.component';
import { CelebrateStatsBarComponent } from './sections/celebrate-stats-bar/celebrate-stats-bar.component';
import { CelebrateVenueTiersComponent } from './sections/celebrate-venue-tiers/celebrate-venue-tiers.component';
import { CelebrateGrandBlueComponent } from './sections/celebrate-grand-blue/celebrate-grand-blue.component';
import { CelebrateEventTypesComponent } from './sections/celebrate-event-types/celebrate-event-types.component';
import { CelebrateRooftopPhotosComponent } from './sections/celebrate-rooftop-photos/celebrate-rooftop-photos.component';
import { CelebrateGalleryComponent } from './sections/celebrate-gallery/celebrate-gallery.component';
import { CelebrateServicesComponent } from './sections/celebrate-services/celebrate-services.component';
import { CelebrateInquiryComponent } from './sections/celebrate-inquiry/celebrate-inquiry.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-celebrate',
  imports: [
    CelebrateHeroComponent,
    CelebrateStatsBarComponent,
    CelebrateVenueTiersComponent,
    CelebrateGrandBlueComponent,
    CelebrateEventTypesComponent,
    CelebrateRooftopPhotosComponent,
    CelebrateGalleryComponent,
    CelebrateServicesComponent,
    CelebrateInquiryComponent
  ],
  templateUrl: './celebrate.component.html',
  styleUrl: './celebrate.component.scss'
})
export class CelebrateComponent implements OnInit, OnDestroy {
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
      title: 'Celebrate | Wedding in the Sky | Saninro Hotel Ragama',
      description: "Wedding in the Sky at Saninro Hotel - Ragama's premier rooftop wedding venue with Lotus Tower views. Grand ballroom celebrations for up to 250 guests.",
      keywords: 'wedding venue Ragama, rooftop wedding Sri Lanka, Lotus Tower wedding, grand ballroom, Saninro celebrations'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}