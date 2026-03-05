import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { OasisHeroComponent } from './sections/oasis-hero/oasis-hero.component';
import { OasisStatsBarComponent } from './sections/oasis-stats-bar/oasis-stats-bar.component';
import { OasisDayPassComponent } from './sections/oasis-day-pass/oasis-day-pass.component';
import { OasisPoolFeaturesComponent } from './sections/oasis-pool-features/oasis-pool-features.component';
import { OasisPartnerServicesComponent } from './sections/oasis-partner-services/oasis-partner-services.component';
import { OasisWellnessPackagesComponent } from './sections/oasis-wellness-packages/oasis-wellness-packages.component';
import { OasisRefreshmentsComponent } from './sections/oasis-refreshments/oasis-refreshments.component';
import { OasisPoolInfoComponent } from './sections/oasis-pool-info/oasis-pool-info.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-oasis',
  imports: [
    OasisHeroComponent,
    OasisStatsBarComponent,
    OasisDayPassComponent,
    OasisPoolFeaturesComponent,
    OasisPartnerServicesComponent,
    OasisWellnessPackagesComponent,
    OasisRefreshmentsComponent,
    OasisPoolInfoComponent,
  ],
  templateUrl: './oasis.component.html',
  styleUrl: './oasis.component.scss'
})
export class OasisComponent implements OnInit, OnDestroy {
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
      title: 'The Oasis | Only Swimming Pool in Ragama | Saninro Hotel',
      description: 'The Oasis at Saninro Hotel - the ONLY swimming pool in the Ragama area. Pool day passes available, poolside dining, on-site gym, salon, and wellness packages.',
      keywords: 'swimming pool Ragama, pool day pass, wellness Sri Lanka, Saninro Oasis, gym Ragama'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}