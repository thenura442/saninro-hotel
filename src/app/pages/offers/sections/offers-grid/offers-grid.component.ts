import { Component, Input, computed, signal, effect } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface OfferInclude {
  text: string;
}

interface Offer {
  id: string;
  category: string;
  badge: string;
  badgeType: 'hot' | 'new' | 'popular' | 'limited';
  image: string;
  categoryLabel: string;
  name: string;
  description: string;
  includes: OfferInclude[];
  originalPrice?: string;
  price: string;
  priceNote: string;
  ctaText: string;
  ctaLink: string;
}

@Component({
  selector: 'app-offers-grid',
  imports: [RouterLink, TitleCasePipe, FadeInDirective],
  templateUrl: './offers-grid.component.html',
  styleUrl: './offers-grid.component.scss'
})
export class OffersGridComponent {
  // Use a writable signal for the active filter
  activeFilterSignal = signal<string>('all');

  // Input setter that updates the signal
  @Input() 
  set activeFilter(value: string) {
    if (value !== undefined && value !== null) {
      this.activeFilterSignal.set(value);
    }
  }

  offers: Offer[] = [
    {
      id: 'transit-package',
      category: 'stay',
      badge: 'Hot Deal',
      badgeType: 'hot',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=85',
      categoryLabel: 'Stay',
      name: 'Transit Package',
      description: 'Perfect for Ella train travelers. One night with ultra-early checkout and packed breakfast.',
      includes: [
        { text: 'Standard room' },
        { text: '4:30am checkout' },
        { text: 'Packed breakfast' },
        { text: 'Luggage storage' }
      ],
      price: 'Rs. 12,500',
      priceNote: 'per night',
      ctaText: 'Book Now',
      ctaLink: '/contact'
    },
    {
      id: 'weekend-getaway',
      category: 'stay',
      badge: 'Popular',
      badgeType: 'popular',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=85',
      categoryLabel: 'Stay',
      name: 'Weekend Getaway',
      description: 'Escape the city for a luxurious weekend. Two nights with all the perks.',
      includes: [
        { text: '2 nights deluxe' },
        { text: 'Daily breakfast' },
        { text: 'Pool access' },
        { text: 'Airport transfer' }
      ],
      originalPrice: 'Rs. 45,000',
      price: 'Rs. 35,000',
      priceNote: 'per couple',
      ctaText: 'Book Now',
      ctaLink: '/contact'
    },
    {
      id: 'pool-day-pass',
      category: 'pool',
      badge: 'New',
      badgeType: 'new',
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&q=85',
      categoryLabel: 'Pool',
      name: 'Pool Day Pass',
      description: "Full day access to Ragama's only swimming pool. Walk-ins welcome.",
      includes: [
        { text: 'Full day access' },
        { text: 'Sun lounger' },
        { text: 'Towel service' },
        { text: 'Welcome drink' }
      ],
      price: 'Rs. 2,500',
      priceNote: 'per person',
      ctaText: 'Learn More',
      ctaLink: '/oasis'
    },
    {
      id: 'cloud7-date-night',
      category: 'dining',
      badge: 'Limited',
      badgeType: 'limited',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85',
      categoryLabel: 'Dining',
      name: 'Cloud 7 Date Night',
      description: "Romantic dinner for two at Ragama's first cocktail bar with 360° views.",
      includes: [
        { text: '4-course dinner' },
        { text: 'Bottle of wine' },
        { text: 'Window table' },
        { text: 'Dessert platter' }
      ],
      price: 'Rs. 18,000',
      priceNote: 'per couple',
      ctaText: 'Reserve',
      ctaLink: '/taste'
    },
    {
      id: 'grand-blue-wedding',
      category: 'events',
      badge: 'Popular',
      badgeType: 'popular',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=85',
      categoryLabel: 'Events',
      name: 'Grand Blue Wedding',
      description: 'All-inclusive wedding package with dedicated coordinator and full catering.',
      includes: [
        { text: 'Ballroom venue' },
        { text: 'Full catering' },
        { text: 'Decor package' },
        { text: 'Bridal suite' }
      ],
      price: 'From Rs. 550,000',
      priceNote: 'all-inclusive',
      ctaText: 'Inquire',
      ctaLink: '/celebrate'
    },
    {
      id: 'full-day-retreat',
      category: 'pool',
      badge: 'New',
      badgeType: 'new',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=85',
      categoryLabel: 'Wellness',
      name: 'Full Day Retreat',
      description: 'Complete wellness experience with pool, spa, gym, and Cloud 7 lunch.',
      includes: [
        { text: 'Pool day pass' },
        { text: '1-hour spa' },
        { text: 'Lunch included' },
        { text: 'Gym access' }
      ],
      originalPrice: 'Rs. 12,000',
      price: 'Rs. 8,500',
      priceNote: 'per person',
      ctaText: 'Book Now',
      ctaLink: '/oasis'
    }
  ];

  // Computed signal for filtered offers
  filteredOffers = computed(() => {
    const filter = this.activeFilterSignal();
    console.log('Filter changed to:', filter); // Debug log
    if (filter === 'all') {
      return this.offers;
    }
    return this.offers.filter(offer => offer.category === filter);
  });

  // Get current filter value
  get currentFilter(): string {
    return this.activeFilterSignal();
  }

  // Get count of filtered offers
  get offerCount(): number {
    return this.filteredOffers().length;
  }
}