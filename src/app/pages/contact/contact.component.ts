import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// Sections
import { ContactHeroComponent } from './sections/contact-hero/contact-hero.component';
import { ContactQuickInfoComponent } from './sections/contact-quick-info/contact-quick-info.component';
import { ContactMapComponent } from './sections/contact-map/contact-map.component';
import { ContactDistancesComponent } from './sections/contact-distances/contact-distances.component';
import { ContactDirectionsComponent } from './sections/contact-directions/contact-directions.component';
import { ContactFormComponent } from './sections/contact-form/contact-form.component';

// Services
import { SeoService } from '../../core/services/seo/seo.service';
import { AnimationService } from '../../core/services/animation/animation.service';

@Component({
  selector: 'app-contact',
  imports: [
    ContactHeroComponent,
    ContactQuickInfoComponent,
    ContactMapComponent,
    ContactDistancesComponent,
    ContactDirectionsComponent,
    ContactFormComponent
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit, OnDestroy {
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
      title: 'Contact & Directions | Saninro Hotel Ragama | 100m from Railway Station',
      description: 'Contact Saninro Hotel Ragama. 100m from Ragama Railway Station, 200m from Medical Faculty. 24/7 front desk, directions by train, car, and tuk-tuk.',
      keywords: 'Saninro Hotel contact, Ragama hotel directions, hotel near Ragama station, Saninro address'
    });
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.animationService.killAllScrollTriggers();
    }
  }
}