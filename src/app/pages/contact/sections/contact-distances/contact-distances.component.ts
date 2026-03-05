import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface DistanceCard {
  icon: string;
  title: string;
  value: string;
  description: string;
}

@Component({
  selector: 'app-contact-distances',
  imports: [FadeInDirective],
  templateUrl: './contact-distances.component.html',
  styleUrl: './contact-distances.component.scss'
})
export class ContactDistancesComponent {
  distances: DistanceCard[] = [
    {
      icon: 'station',
      title: 'Ragama Station',
      value: '100m',
      description: '2 minute walk'
    },
    {
      icon: 'medical',
      title: 'Medical Faculty',
      value: '200m',
      description: '3 minute walk'
    },
    {
      icon: 'basilica',
      title: 'Thewatta Basilica',
      value: '2km',
      description: '5 minute drive'
    },
    {
      icon: 'airport',
      title: 'BIA Airport',
      value: '25km',
      description: '40 minute drive'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'station':
        return 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z M4 22V15';
      case 'medical':
        return 'M22 12h-4l-3 9L9 3l-3 9H2';
      case 'basilica':
        return 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5';
      case 'airport':
        return 'M5 17H4a2 2 0 01-2-2V5a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2h-1 M12 15l5 6H7l5-6';
      default:
        return '';
    }
  }
}