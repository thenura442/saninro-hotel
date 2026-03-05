import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Amenity {
  icon: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-stay-amenities',
  imports: [FadeInDirective],
  templateUrl: './stay-amenities.component.html',
  styleUrl: './stay-amenities.component.scss'
})
export class StayAmenitiesComponent {
  amenities: Amenity[] = [
    {
      icon: 'blackout',
      name: 'Blackout Curtains',
      description: 'Sleep at any hour, whenever your journey demands'
    },
    {
      icon: 'shower',
      name: 'Rainfall Showers',
      description: 'Wash away the miles with premium water pressure'
    },
    {
      icon: 'tv',
      name: 'Smart TV',
      description: 'Netflix, streaming, and local channels'
    },
    {
      icon: 'wifi',
      name: 'High-Speed WiFi',
      description: 'Stay connected with complimentary fiber internet'
    },
    {
      icon: 'coffee',
      name: 'Premium Coffee',
      description: 'Nespresso machine with local Ceylon blends'
    },
    {
      icon: 'usb',
      name: 'USB Charging',
      description: 'Bedside ports for all your devices'
    },
    {
      icon: 'linens',
      name: 'Luxury Linens',
      description: '400-thread count Egyptian cotton sheets'
    },
    {
      icon: 'safe',
      name: 'In-Room Safe',
      description: 'Secure storage for valuables and devices'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'blackout':
        return 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z';
      case 'shower':
        return 'M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M12 8v4m0 4v4m4-6h4M4 12h4m7.07-7.07l2.83 2.83M6.93 17.07l2.83-2.83m0-4.48l-2.83-2.83m10.14 10.14l-2.83-2.83';
      case 'tv':
        return 'M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7z M12 11v6m-3-3h6';
      case 'wifi':
        return 'M5 12.55a11 11 0 0 1 14.08 0m-11.07 3a6 6 0 0 1 8.06 0M12 19l.01-.01 M2 8.82a15 15 0 0 1 20 0';
      case 'coffee':
        return 'M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z M6 1v3M10 1v3M14 1v3';
      case 'usb':
        return 'M4 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4z M12 18h.01';
      case 'linens':
        return 'M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5';
      case 'safe':
        return 'M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9z M7 11V7a5 5 0 0 1 10 0v4';
      default:
        return '';
    }
  }
}