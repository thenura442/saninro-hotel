import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface GalleryImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-celebrate-gallery',
  imports: [FadeInDirective],
  templateUrl: './celebrate-gallery.component.html',
  styleUrl: './celebrate-gallery.component.scss'
})
export class CelebrateGalleryComponent {
  images: GalleryImage[] = [
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=85', alt: 'Wedding at Saninro' },
    { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&q=85', alt: 'Wedding reception' },
    { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=85', alt: 'Bride and groom' },
    { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=400&q=85', alt: 'Wedding cake' },
    { src: 'https://images.unsplash.com/photo-1470290378698-263fa7ca60ab?w=400&q=85', alt: 'Wedding decor' }
  ];
}