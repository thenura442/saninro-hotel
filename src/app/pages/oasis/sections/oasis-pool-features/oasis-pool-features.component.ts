import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-oasis-pool-features',
  imports: [FadeInDirective],
  templateUrl: './oasis-pool-features.component.html',
  styleUrl: './oasis-pool-features.component.scss'
})
export class OasisPoolFeaturesComponent {
  features: Feature[] = [
    {
      icon: 'sun',
      title: 'Sun Deck',
      description: 'Premium loungers with umbrellas and dedicated service'
    },
    {
      icon: 'bar',
      title: 'Poolside Bar',
      description: 'Cocktails, mocktails, and fresh juices delivered to you'
    },
    {
      icon: 'lifeguard',
      title: 'Lifeguard',
      description: 'Trained lifeguard on duty during all operating hours'
    },
    {
      icon: 'lockers',
      title: 'Lockers',
      description: 'Secure storage for your belongings while you swim'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'sun':
        return 'M12 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0 M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42';
      case 'bar':
        return 'M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3 M10 1v3 M14 1v3';
      case 'lifeguard':
        return 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75';
      case 'lockers':
        return 'M3 3h7v7H3V3z M14 3h7v7h-7V3z M14 14h7v7h-7v-7z M3 14h7v7H3v-7z';
      default:
        return '';
    }
  }
}