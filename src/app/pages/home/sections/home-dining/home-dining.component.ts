import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface DiningImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-home-dining',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './home-dining.component.html',
  styleUrl: './home-dining.component.scss'
})
export class HomeDiningComponent {
  images: DiningImage[] = [
    {
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85',
      alt: 'Cloud 7 Restaurant interior'
    },
    {
      src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=85',
      alt: 'Signature dish at Cloud 7'
    },
    {
      src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=85',
      alt: 'Cloud 7 Rooftop bar cocktails'
    }
  ];
}