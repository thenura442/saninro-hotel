import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { StayHeroComponent } from './sections/stay-hero/stay-hero.component';
import { StayStatsBarComponent } from './sections/stay-stats-bar/stay-stats-bar.component';
import { StayIntroComponent } from './sections/stay-intro/stay-intro.component';
import { StayGuestProfilesComponent } from './sections/stay-guest-profiles/stay-guest-profiles.component';
import { StayRoomCategoriesComponent } from './sections/stay-room-categories/stay-room-categories.component';
import { StayAmenitiesComponent } from './sections/stay-amenities/stay-amenities.component';
import { StayExtendedStayComponent } from './sections/stay-extended-stay/stay-extended-stay.component';
import { StayFaqComponent } from './sections/stay-faq/stay-faq.component';
import { StayCtaComponent } from './sections/stay-cta/stay-cta.component';

// Shared
import { CurvedDividerComponent } from '../../shared/components/curved-divider/curved-divider.component';
import { SubtleDividerComponent } from '../../shared/components/subtle-divider/subtle-divider.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';


@Component({
  selector: 'app-stay',
  imports: [
    StayHeroComponent,
    StayStatsBarComponent,
    StayIntroComponent,
    CurvedDividerComponent,
    StayGuestProfilesComponent,
    SubtleDividerComponent,
    StayRoomCategoriesComponent,
    StayAmenitiesComponent,
    StayExtendedStayComponent,
    StayFaqComponent,
    StayCtaComponent
  ],
  templateUrl: './stay.component.html',
  styleUrl: './stay.component.scss'
})
export class StayComponent implements OnInit, OnDestroy {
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
      title: 'Rooms & Suites | Saninro Hotel Ragama',
      description: '24 thoughtfully designed rooms and suites at Saninro Hotel Ragama. From cozy Standard rooms to the luxurious Penthouse Suite with private terrace and city views.',
      keywords: 'Saninro rooms, Ragama hotel rooms, hotel suites Ragama, luxury accommodation Sri Lanka, penthouse suite'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}