import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-taste-rooftop-experience',
  imports: [FadeInDirective],
  templateUrl: './taste-rooftop-experience.component.html',
  styleUrl: './taste-rooftop-experience.component.scss'
})
export class TasteRooftopExperienceComponent {
  features: Feature[] = [
    {
      icon: 'sun',
      title: 'Golden Hour',
      description: 'Watch the sun set behind the Lotus Tower as the sky turns amber and pink'
    },
    {
      icon: 'moon',
      title: 'Night Views',
      description: 'City lights shimmer below while stars emerge above—pure magic after dark'
    },
    {
      icon: 'tower',
      title: 'Lotus Tower',
      description: "Sri Lanka's iconic landmark visible on the horizon—your perfect photo backdrop"
    },
    {
      icon: 'events',
      title: 'Private Events',
      description: 'Reserve the rooftop for intimate celebrations and corporate gatherings'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'sun':
        return 'M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42';
      case 'moon':
        return 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z';
      case 'tower':
        return 'M3 3h18v18H3V3z M3 9h18 M9 21V9';
      case 'events':
        return 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75';
      default:
        return '';
    }
  }
}