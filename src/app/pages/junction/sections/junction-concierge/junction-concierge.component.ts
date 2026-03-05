import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface ConciergeService {
  icon: string;
  title: string;
  description: string;
  tag: string;
}

@Component({
  selector: 'app-junction-concierge',
  imports: [FadeInDirective],
  templateUrl: './junction-concierge.component.html',
  styleUrl: './junction-concierge.component.scss'
})
export class JunctionConciergeComponent {
  services: ConciergeService[] = [
    {
      icon: 'shuttle',
      title: 'Airport Shuttle',
      description: 'Private, air-conditioned pickup & drop-off available 24/7. We track your flight and adjust for delays.',
      tag: 'Inquire for rates'
    },
    {
      icon: 'ticket',
      title: 'Train Ticket Assistance',
      description: 'Hard to get tickets? We can help reserve your seats for Kandy or Ella. Subject to availability.',
      tag: 'Book in Advance'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'shuttle':
        return 'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10V6c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v4l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2 M7 17a2 2 0 100-4 2 2 0 000 4z M17 17a2 2 0 100-4 2 2 0 000 4z M5 17h10';
      case 'ticket':
        return 'M2 6h20v12H2V6z M22 10H2 M7 15h4';
      default:
        return '';
    }
  }
}