import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Offer {
  title: string;
  description: string;
  image: string;
  tag: string;
  priceValue: string;
  priceNote: string;
}

@Component({
  selector: 'app-home-offers',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './home-offers.component.html',
  styleUrl: './home-offers.component.scss'
})
export class HomeOffersComponent {
  offers: Offer[] = [
    {
      title: 'Weekend Getaway',
      description: '2 nights stay, breakfast included, complimentary airport transfer.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=85',
      tag: 'Limited Time',
      priceValue: '$199',
      priceNote: 'per couple'
    },
    {
      title: 'Pool Day Pass',
      description: 'Full day pool access, lounge chairs, towels, welcome drink.',
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&q=85',
      tag: 'Popular',
      priceValue: '$25',
      priceNote: 'per person'
    },
    {
      title: 'Grand Blue Wedding',
      description: 'Complete package with rooftop ceremony, reception for 100 guests.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=85',
      tag: 'Wedding Season',
      priceValue: 'From $2,500',
      priceNote: 'all-inclusive'
    }
  ];
}