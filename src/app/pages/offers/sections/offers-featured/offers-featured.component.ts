import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Feature {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-offers-featured',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './offers-featured.component.html',
  styleUrl: './offers-featured.component.scss'
})
export class OffersFeaturedComponent {
  features: Feature[] = [
    { icon: 'suite', label: '3 nights Executive Suite' },
    { icon: 'breakfast', label: 'Daily breakfast in bed' },
    { icon: 'spa', label: 'Couples spa treatment' },
    { icon: 'dinner', label: 'Sunset dinner at Cloud 7' },
    { icon: 'transfer', label: 'Airport transfers included' },
    { icon: 'welcome', label: 'Welcome champagne & flowers' }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'suite':
        return 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10';
      case 'breakfast':
        return 'M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z';
      case 'spa':
        return 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z';
      case 'dinner':
        return 'M12 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0 M12 1v2 M12 21v2';
      case 'transfer':
        return 'M1 3h15v13H1V3z M16 8h4l3 3v5h-7V8z M5.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z M18.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z';
      case 'welcome':
        return 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z';
      default:
        return '';
    }
  }
}