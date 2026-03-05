import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface ContactCard {
  icon: string;
  label: string;
  lines: string[];
  link?: string;
  linkType?: 'tel' | 'email' | 'none';
}

@Component({
  selector: 'app-contact-quick-info',
  imports: [FadeInDirective],
  templateUrl: './contact-quick-info.component.html',
  styleUrl: './contact-quick-info.component.scss'
})
export class ContactQuickInfoComponent {
  cards: ContactCard[] = [
    {
      icon: 'phone',
      label: 'Phone',
      lines: ['+94 11 295 8888'],
      link: 'tel:+94112958888',
      linkType: 'tel'
    },
    {
      icon: 'email',
      label: 'Email',
      lines: ['hello@saninro.com'],
      link: 'mailto:hello@saninro.com',
      linkType: 'email'
    },
    {
      icon: 'location',
      label: 'Address',
      lines: ['28 Mahabage Road', 'Ragama 11010'],
      linkType: 'none'
    },
    {
      icon: 'clock',
      label: 'Front Desk',
      lines: ['24/7', 'Always Open'],
      linkType: 'none'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'phone':
        return 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z';
      case 'email':
        return 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6';
      case 'location':
        return 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 10m-3 0a3 3 0 106 0 3 3 0 10-6 0';
      case 'clock':
        return 'M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0 M12 6v6l4 2';
      default:
        return '';
    }
  }
}