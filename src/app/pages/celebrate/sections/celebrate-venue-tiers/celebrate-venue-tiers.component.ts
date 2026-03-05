import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface VenueFeature {
  text: string;
}

interface Venue {
  name: string;
  capacity: string;
  description: string;
  image: string;
  features: VenueFeature[];
  price: string;
  priceNote: string;
  featured: boolean;
}

@Component({
  selector: 'app-celebrate-venue-tiers',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './celebrate-venue-tiers.component.html',
  styleUrl: './celebrate-venue-tiers.component.scss'
})
export class CelebrateVenueTiersComponent {
  venues: Venue[] = [
    {
      name: 'Cloud 7 Rooftop',
      capacity: 'Up to 60 guests',
      description: 'Intimate ceremonies under the stars with panoramic city views and the iconic Lotus Tower backdrop.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=85',
      features: [
        { text: '360° panoramic views' },
        { text: 'Sunset ceremony option' },
        { text: 'Cocktail reception included' },
        { text: 'Photography-perfect setting' }
      ],
      price: 'From Rs. 350,000',
      priceNote: 'ceremony package',
      featured: false
    },
    {
      name: 'Grand Ballroom',
      capacity: 'Up to 250 guests',
      description: 'Our flagship venue for grand celebrations. Elegant chandeliers, state-of-the-art sound, and dedicated bridal suite.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&q=85',
      features: [
        { text: 'Crystal chandeliers' },
        { text: 'Professional sound & lighting' },
        { text: 'Private bridal suite' },
        { text: 'Full catering service' }
      ],
      price: 'From Rs. 550,000',
      priceNote: 'all-inclusive',
      featured: true
    },
    {
      name: 'Garden Terrace',
      capacity: 'Up to 100 guests',
      description: 'Lush tropical setting perfect for daytime ceremonies and outdoor receptions with natural beauty.',
      image: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&q=85',
      features: [
        { text: 'Natural greenery backdrop' },
        { text: 'Covered & open areas' },
        { text: 'Fairy light canopy' },
        { text: 'BBQ station option' }
      ],
      price: 'From Rs. 400,000',
      priceNote: 'ceremony + reception',
      featured: false
    }
  ];
}