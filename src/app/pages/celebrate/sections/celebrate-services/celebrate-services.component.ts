import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Service {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-celebrate-services',
  imports: [FadeInDirective],
  templateUrl: './celebrate-services.component.html',
  styleUrl: './celebrate-services.component.scss'
})
export class CelebrateServicesComponent {
  services: Service[] = [
    {
      icon: 'coordinator',
      title: 'Dedicated Coordinator',
      description: 'Your personal event specialist from first consultation to final farewell, ensuring every detail is perfect.'
    },
    {
      icon: 'catering',
      title: 'In-House Catering',
      description: 'From traditional Sri Lankan to international cuisine, our chefs craft menus tailored to your taste.'
    },
    {
      icon: 'decor',
      title: 'Decor & Design',
      description: 'Transform our spaces to match your vision with our network of trusted decorators and florists.'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'coordinator':
        return 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75';
      case 'catering':
        return 'M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3 M10 1v3 M14 1v3';
      case 'decor':
        return 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
      default:
        return '';
    }
  }
}