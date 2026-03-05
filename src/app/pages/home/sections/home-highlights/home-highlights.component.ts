import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Highlight {
  title: string;
  description: string;
  image: string;
  badge: string;
  link: string;
  linkText: string;
}

@Component({
  selector: 'app-home-highlights',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './home-highlights.component.html',
  styleUrl: './home-highlights.component.scss'
})
export class HomeHighlightsComponent {
  highlights: Highlight[] = [
    {
      title: 'Cloud 7 Rooftop',
      description: '360° panoramic views, Lotus Tower on the horizon. The first cocktail bar in Ragama.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=85',
      badge: 'Signature Venue',
      link: '/taste',
      linkText: 'Explore dining'
    },
    {
      title: 'The Oasis Pool',
      description: 'The only swimming pool in the Ragama area. Escape the heat or enjoy a poolside day pass.',
      image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&q=85',
      badge: 'Only in Ragama',
      link: '/oasis',
      linkText: 'Discover wellness'
    },
    {
      title: 'Rooftop Weddings',
      description: "Say 'I do' with the Lotus Tower as your backdrop. Grand Hall for 100+ guests.",
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=85',
      badge: 'Wedding in the Sky',
      link: '/celebrate',
      linkText: 'Plan your event'
    }
  ];
}