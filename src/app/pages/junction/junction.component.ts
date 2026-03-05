import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { JunctionHeroComponent } from './sections/junction-hero/junction-hero.component';
import { JunctionMarqueeComponent } from './sections/junction-marquee/junction-marquee.component';
import { JunctionTierMapComponent } from './sections/junction-tier-map/junction-tier-map.component';
import { JunctionDestinationsComponent } from './sections/junction-destinations/junction-destinations.component';
import { JunctionJourneyComponent } from './sections/junction-journey/junction-journey.component';
import { JunctionConciergeComponent } from './sections/junction-concierge/junction-concierge.component';
import { JunctionExploreComponent } from './sections/junction-explore/junction-explore.component';
import { JunctionScheduleComponent } from './sections/junction-schedule/junction-schedule.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-junction',
  imports: [
    JunctionHeroComponent,
    JunctionMarqueeComponent,
    JunctionTierMapComponent,
    JunctionDestinationsComponent,
    JunctionJourneyComponent,
    JunctionConciergeComponent,
    JunctionExploreComponent,
    JunctionScheduleComponent
  ],
  templateUrl: './junction.component.html',
  styleUrl: './junction.component.scss'
})
export class JunctionComponent implements OnInit, OnDestroy {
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
      title: 'Junction | Train Connections from Ragama to Ella, Kandy, Colombo & Beyond',
      description: "Saninro Hotel - the smartest transit stop between Colombo Airport and Ella. 100m to Ragama Railway Station, 40 mins from airport. Gateway to Kandy, Ella, Badulla.",
      keywords: 'Ragama railway station, Ella train, Kandy train, Sri Lanka transit hotel, airport hotel Colombo'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}