import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface FooterLink {
  label: string;
  url: string;
  external?: boolean;
}

interface SocialLink {
  label: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  columns: FooterColumn[] = [
    {
      title: 'Experience',
      links: [
        { label: 'Rooms & Suites', url: '/stay' },
        { label: 'Cloud 7 Restaurant', url: '/taste' },
        { label: 'Pool & Wellness', url: '/oasis' },
        { label: 'Transit Hub', url: '/junction' }
      ]
    },
    {
      title: 'Celebrations',
      links: [
        { label: 'Weddings', url: '/celebrate' },
        { label: 'Corporate Events', url: '/celebrate' },
        { label: 'Private Parties', url: '/celebrate' },
        { label: 'Packages', url: '/offers' }
      ]
    },
    {
      title: 'Contact',
      links: [
        { label: '+94 11 295 8888', url: 'tel:+94112958888', external: true },
        { label: 'hello@saninro.com', url: 'mailto:hello@saninro.com', external: true },
        { label: '28 Mahabage Road', url: '/contact' },
        { label: 'Ragama 11010', url: '/contact' }
      ]
    },
    {
      title: 'Quick Links',
      links: [
        { label: 'Special Offers', url: '/offers' },
        { label: 'Directions', url: '/contact' },
        { label: 'Gift Cards', url: '#' },
        { label: 'Travel Agents', url: '#' }
      ]
    }
  ];

  socialLinks: SocialLink[] = [
    { label: 'Instagram', url: '#' },
    { label: 'Facebook', url: '#' },
    { label: 'TripAdvisor', url: '#' }
  ];
}