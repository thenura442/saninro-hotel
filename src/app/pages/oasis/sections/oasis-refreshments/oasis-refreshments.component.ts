import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface RefreshmentItem {
  name: string;
  description: string;
  price: string;
}

@Component({
  selector: 'app-oasis-refreshments',
  imports: [FadeInDirective],
  templateUrl: './oasis-refreshments.component.html',
  styleUrl: './oasis-refreshments.component.scss'
})
export class OasisRefreshmentsComponent {
  items: RefreshmentItem[] = [
    {
      name: 'Fresh Thambili',
      description: 'King Coconut — Chilled, straight from the shell',
      price: 'Rs. 300'
    },
    {
      name: 'Tropical Smoothie',
      description: 'Mango, pineapple, passion fruit blend',
      price: 'Rs. 650'
    },
    {
      name: 'Pool Platter',
      description: 'Fresh fruit, cheese, and crackers',
      price: 'Rs. 1,200'
    },
    {
      name: 'Sunset Cocktail',
      description: 'Signature rum-based tropical blend',
      price: 'Rs. 1,500'
    },
    {
      name: 'Iced Coffee',
      description: 'Cold brew with vanilla and cream',
      price: 'Rs. 550'
    }
  ];
}