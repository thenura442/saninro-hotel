import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Feature {
  icon: string;
  label: string;
}

interface GalleryImage {
  src: string;
  alt: string;
  span: boolean;
}

@Component({
  selector: 'app-celebrate-grand-blue',
  imports: [FadeInDirective],
  templateUrl: './celebrate-grand-blue.component.html',
  styleUrl: './celebrate-grand-blue.component.scss'
})
export class CelebrateGrandBlueComponent {
  features: Feature[] = [
    { icon: 'heart', label: 'Dedicated Coordinator' },
    { icon: 'decor', label: 'Full Decor Package' },
    { icon: 'catering', label: 'Premium Catering' },
    { icon: 'photo', label: 'Photography Package' },
    { icon: 'music', label: 'Live Entertainment' },
    { icon: 'suite', label: 'Bridal Suite Night' }
  ];

  images: GalleryImage[] = [
    { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=85', alt: 'Grand Blue Wedding', span: true },
    { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=85', alt: 'Wedding reception', span: false },
    { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=400&q=85', alt: 'Wedding decor', span: false }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'heart':
        return 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z';
      case 'decor':
        return 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5';
      case 'catering':
        return 'M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z';
      case 'photo':
        return 'M3 3h18v18H3V3z M8.5 8.5m-1.5 0a1.5 1.5 0 103 0 1.5 1.5 0 00-3 0 M21 15l-5-5L5 21';
      case 'music':
        return 'M9 18V5l12-2v13 M6 18a3 3 0 100-6 3 3 0 000 6z M18 16a3 3 0 100-6 3 3 0 000 6z';
      case 'suite':
        return 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10';
      default:
        return '';
    }
  }
}