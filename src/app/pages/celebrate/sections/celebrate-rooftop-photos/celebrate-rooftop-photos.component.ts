import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface PhotoFeature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-celebrate-rooftop-photos',
  imports: [FadeInDirective],
  templateUrl: './celebrate-rooftop-photos.component.html',
  styleUrl: './celebrate-rooftop-photos.component.scss'
})
export class CelebrateRooftopPhotosComponent {
  features: PhotoFeature[] = [
    {
      icon: 'sun',
      title: 'Golden Hour',
      description: '5:30pm - 6:30pm optimal'
    },
    {
      icon: 'camera',
      title: '360° Views',
      description: 'Every angle is stunning'
    },
    {
      icon: 'moon',
      title: 'Night Magic',
      description: 'City lights create drama'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'sun':
        return 'M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42';
      case 'camera':
        return 'M3 3h18v18H3V3z M8.5 8.5m-1.5 0a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0 M21 15l-5-5L5 21';
      case 'moon':
        return 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z';
      default:
        return '';
    }
  }
}