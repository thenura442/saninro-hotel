import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { HomeHeroComponent } from './sections/home-hero/home-hero.component';
import { HomeIntroComponent } from './sections/home-intro/home-intro.component';
import { HomeSectionBreakComponent } from './sections/home-section-break/home-section-break.component';
import { HomeProximityComponent } from './sections/home-proximity/home-proximity.component';
import { HomeRoomsComponent } from './sections/home-rooms/home-rooms.component';
import { HomeHighlightsComponent } from './sections/home-highlights/home-highlights.component';
import { HomeDiningComponent } from './sections/home-dining/home-dining.component';
import { HomeEventsComponent } from './sections/home-events/home-events.component';
import { HomeLocationStripComponent } from './sections/home-location-strip/home-location-strip.component';
import { HomeOffersComponent } from './sections/home-offers/home-offers.component';
import { HomeQuoteComponent } from './sections/home-quote/home-quote.component';
import { HomeTestimonialComponent } from './sections/home-testimonial/home-testimonial.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-home',
  imports: [
    HomeHeroComponent,
    HomeIntroComponent,
    HomeSectionBreakComponent,
    HomeProximityComponent,
    HomeRoomsComponent,
    HomeHighlightsComponent,
    HomeQuoteComponent,
    HomeDiningComponent,
    HomeLocationStripComponent,
    HomeOffersComponent,
    HomeEventsComponent,
    HomeTestimonialComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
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
      title: 'Saninro Hotel Ragama | Best Hotel Near Ragama Station & Medical Faculty',
      description: 'Saninro Hotel Ragama - luxury transit hotel just 100m from Ragama Railway Station & 200m from Medical Faculty. Cloud 7 rooftop dining, only pool in Ragama, wedding venues with sky views.',
      keywords: 'Ragama hotel, hotel near Ragama station, Medical Faculty Ragama accommodation, transit hotel Sri Lanka, Cloud 7 rooftop, wedding venue Ragama'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}