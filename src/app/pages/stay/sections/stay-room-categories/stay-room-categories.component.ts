import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface RoomAmenity {
  name: string;
}

interface FeaturedRoom {
  name: string;
  tagline: string;
  description: string;
  image: string;
  badge: string;
  amenities: string[];
  price: string;
  priceNote: string;
}

interface RoomCard {
  name: string;
  tagline: string;
  description: string;
  image: string;
  tag?: string;
  area: string;
  bed: string;
  price: string;
}

@Component({
  selector: 'app-stay-room-categories',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './stay-room-categories.component.html',
  styleUrl: './stay-room-categories.component.scss'
})
export class StayRoomCategoriesComponent {
  featuredRoom: FeaturedRoom = {
    name: 'The Penthouse Suite',
    tagline: 'Where the city unfolds beneath you',
    description: 'Our crown jewel. 85 square meters of pure indulgence on the top floor, with a private terrace overlooking Ragama and distant hills. Separate living area, walk-in closet, and a bathroom that rivals any spa. For those who believe the journey deserves its own destination.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=85',
    badge: 'Signature Suite',
    amenities: ['Private Terrace', 'Living Room', 'King Bed', 'Bathtub + Shower', 'City Views'],
    price: '$350',
    priceNote: 'per night'
  };

  rooms: RoomCard[] = [
    {
      name: 'Deluxe Suite',
      tagline: 'Space to breathe, room to unwind',
      description: '55 sqm of thoughtful luxury with separate seating area, work desk, and partial city views. The sweet spot between comfort and indulgence.',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=85',
      tag: 'Most Popular',
      area: '55m²',
      bed: 'King',
      price: '$180'
    },
    {
      name: 'Superior Room',
      tagline: 'Everything you need, nothing you don\'t',
      description: '38 sqm of refined comfort. Queen or twin configuration available. Perfect for the discerning traveler who values quality rest.',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=85',
      area: '38m²',
      bed: 'Queen',
      price: '$120'
    },
    {
      name: 'Standard Room',
      tagline: 'Smart comfort for smart travelers',
      description: '28 sqm of essential luxury. Compact but never cramped, with the same quality beds and rainfall showers as our suites.',
      image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&q=85',
      tag: 'Best Value',
      area: '28m²',
      bed: 'Double',
      price: '$85'
    }
  ];
}