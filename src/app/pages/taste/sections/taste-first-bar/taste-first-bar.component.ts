import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Highlight {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-taste-first-bar',
  imports: [FadeInDirective],
  templateUrl: './taste-first-bar.component.html',
  styleUrl: './taste-first-bar.component.scss'
})
export class TasteFirstBarComponent {
  highlights: Highlight[] = [
    { icon: 'cocktail', label: 'Craft Cocktails' },
    { icon: 'star', label: 'Premium Spirits' },
    { icon: 'music', label: 'Live Music' }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'cocktail':
        return 'M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z';
      case 'star':
        return 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
      case 'music':
        return 'M9 18V5l12-2v13 M6 18a3 3 0 100-6 3 3 0 000 6z';
      default:
        return '';
    }
  }
}