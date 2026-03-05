import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface GuestProfile {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-stay-guest-profiles',
  imports: [FadeInDirective],
  templateUrl: './stay-guest-profiles.component.html',
  styleUrl: './stay-guest-profiles.component.scss'
})
export class StayGuestProfilesComponent {
  profiles: GuestProfile[] = [
    {
      icon: 'transit',
      title: 'Transit Travelers',
      subtitle: 'Catching the Ella Train',
      description: "Flying in late? Catching the 6:55am scenic train to Ella? We're 100m from Ragama Station—walk to your platform in under 2 minutes.",
      features: [
        '4:30am early checkout available',
        'Packed breakfast for train',
        'Luggage storage',
        'Airport transfer service'
      ]
    },
    {
      icon: 'medical',
      title: 'Medical Visitors',
      subtitle: 'Hospital & Faculty Access',
      description: '200m from Medical Faculty, 400-600m from major hospitals. Stay close to your loved ones without the hospital waiting room.',
      features: [
        'Extended stay discounts',
        '24/7 front desk support',
        'Quiet, restful rooms',
        'In-room dining available'
      ]
    },
    {
      icon: 'pilgrims',
      title: 'Pilgrims',
      subtitle: 'Spiritual Journeys',
      description: '2km to Thewatta Basilica, 4km to Kelaniya Raja Maha Viharaya. Your peaceful base for spiritual visits in the region.',
      features: [
        'Early morning transport',
        'Group accommodation',
        'Vegetarian meals available',
        'Quiet hours respected'
      ]
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'transit':
        return 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22 L4 15';
      case 'medical':
        return 'M22 12h-4l-3 9L9 3l-3 9H2';
      case 'pilgrims':
        return 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5';
      default:
        return '';
    }
  }
}