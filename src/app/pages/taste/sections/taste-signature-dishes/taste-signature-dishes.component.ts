import { Component, ElementRef, ViewChild, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Dish {
  name: string;
  description: string;
  price: string;
  image: string;
}

@Component({
  selector: 'app-taste-signature-dishes',
  imports: [FadeInDirective],
  templateUrl: './taste-signature-dishes.component.html',
  styleUrl: './taste-signature-dishes.component.scss'
})
export class TasteSignatureDishesComponent {
  @ViewChild('dishesScroll') dishesScrollRef!: ElementRef<HTMLDivElement>;

  private isBrowser: boolean;

  dishes: Dish[] = [
    {
      name: 'Grilled Lobster',
      description: 'Whole lobster grilled to perfection with garlic butter',
      price: 'Rs. 4,500',
      image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=85'
    },
    {
      name: 'Pepper Crab',
      description: 'Sri Lankan mud crab in aromatic black pepper sauce',
      price: 'Rs. 3,800',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=85'
    },
    {
      name: 'Lamb Shank',
      description: '12-hour slow-cooked lamb with creamy mash',
      price: 'Rs. 2,950',
      image: 'https://images.unsplash.com/photo-1432139509613-5c4255815697?w=400&q=85'
    },
    {
      name: 'Seafood Platter',
      description: 'Prawns, calamari, fish, crab - for two',
      price: 'Rs. 5,500',
      image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&q=85'
    },
    {
      name: 'Cloud 7 Pizza',
      description: 'Wood-fired pizza with truffle oil',
      price: 'Rs. 1,850',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=85'
    }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  scrollLeft(): void {
    if (this.isBrowser && this.dishesScrollRef) {
      this.dishesScrollRef.nativeElement.scrollBy({
        left: -400,
        behavior: 'smooth'
      });
    }
  }

  scrollRight(): void {
    if (this.isBrowser && this.dishesScrollRef) {
      this.dishesScrollRef.nativeElement.scrollBy({
        left: 400,
        behavior: 'smooth'
      });
    }
  }
}