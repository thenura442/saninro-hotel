import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface PackageInclude {
  text: string;
}

interface WellnessPackage {
  name: string;
  description: string;
  image: string;
  includes: PackageInclude[];
  price: string;
  priceNote: string;
  featured: boolean;
}

@Component({
  selector: 'app-oasis-wellness-packages',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './oasis-wellness-packages.component.html',
  styleUrl: './oasis-wellness-packages.component.scss'
})
export class OasisWellnessPackagesComponent {
  packages: WellnessPackage[] = [
    {
      name: 'The Refresh',
      description: 'Quick rejuvenation for busy schedules',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=85',
      includes: [
        { text: 'Pool day pass' },
        { text: '30-min express facial' },
        { text: 'Fresh juice' }
      ],
      price: 'Rs. 4,500',
      priceNote: 'per person',
      featured: false
    },
    {
      name: 'Full Day Retreat',
      description: 'The complete wellness experience',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&q=85',
      includes: [
        { text: 'Pool day pass' },
        { text: '1-hour spa treatment' },
        { text: 'Lunch at Cloud 7' },
        { text: 'Gym access' }
      ],
      price: 'Rs. 8,500',
      priceNote: 'per person',
      featured: true
    },
    {
      name: 'Couples Escape',
      description: 'Romance by the pool for two',
      image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=500&q=85',
      includes: [
        { text: '2 pool day passes' },
        { text: 'Private cabana' },
        { text: 'Bottle of wine' },
        { text: 'Cheese platter' }
      ],
      price: 'Rs. 12,000',
      priceNote: 'per couple',
      featured: false
    }
  ];
}