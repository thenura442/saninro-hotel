import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface ServiceFeature {
  text: string;
}

interface Service {
  icon: string;
  title: string;
  badge: string;
  description: string;
  features: ServiceFeature[];
}

@Component({
  selector: 'app-oasis-partner-services',
  imports: [FadeInDirective],
  templateUrl: './oasis-partner-services.component.html',
  styleUrl: './oasis-partner-services.component.scss'
})
export class OasisPartnerServicesComponent {
  services: Service[] = [
    {
      icon: 'gym',
      title: 'Fitness Center',
      badge: 'Partner Gym',
      description: 'Fully equipped gym with cardio machines, free weights, and strength training equipment. Personal trainers available on request.',
      features: [
        { text: 'Cardio Zone' },
        { text: 'Free Weights' },
        { text: 'Personal Training' },
        { text: '6am - 10pm' }
      ]
    },
    {
      icon: 'salon',
      title: 'Beauty Salon',
      badge: 'Partner Spa',
      description: 'Full-service salon offering hair, nails, facials, and beauty treatments. Perfect for pre-event pampering or a relaxing afternoon.',
      features: [
        { text: 'Hair Styling' },
        { text: 'Manicure/Pedicure' },
        { text: 'Facials' },
        { text: 'Appointments' }
      ]
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'gym':
        return 'M6 5v14 M18 5v14 M6 12h12 M3 5h6 M3 19h6 M15 5h6 M15 19h6';
      case 'salon':
        return 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z';
      default:
        return '';
    }
  }
}