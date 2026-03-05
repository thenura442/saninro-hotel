import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface RoomDetail {
  label: string;
  value: string;
}

interface Room {
  name: string;
  tagline: string;
  description: string;
  image: string;
  tag?: string;
  details: RoomDetail[];
}

@Component({
  selector: 'app-home-rooms',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './home-rooms.component.html',
  styleUrl: './home-rooms.component.scss'
})
export class HomeRoomsComponent {
  rooms: Room[] = [
    {
      name: 'Deluxe Room',
      tagline: 'Comfort meets convenience',
      description: 'Thoughtfully designed for the traveler in transit. Blackout curtains for any schedule, rain shower to refresh, workspace if you need it.',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=85',
      tag: 'Most Popular',
      details: [
        { label: 'Space', value: '28m²' },
        { label: 'Bed', value: 'Queen' },
        { label: 'Per night', value: '$89' }
      ]
    },
    {
      name: 'Executive Suite',
      tagline: 'Space to breathe',
      description: 'Separate living area, premium amenities, and views that make you want to linger. For when the journey deserves a grander pause.',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=85',
      details: [
        { label: 'Space', value: '45m²' },
        { label: 'Bed', value: 'King' },
        { label: 'Per night', value: '$149' }
      ]
    },
    {
      name: 'Presidential Suite',
      tagline: 'Uncompromising luxury',
      description: "Private terrace, jacuzzi, panoramic views. This isn't a transit room—it's a destination unto itself. Some guests never make it to Ella.",
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=85',
      tag: 'The Best',
      details: [
        { label: 'Space', value: '72m²' },
        { label: 'Bed', value: 'King' },
        { label: 'Per night', value: '$299' }
      ]
    }
  ];
}