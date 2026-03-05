import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface AtmosphereCard {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-taste-atmosphere',
  imports: [FadeInDirective],
  templateUrl: './taste-atmosphere.component.html',
  styleUrl: './taste-atmosphere.component.scss'
})
export class TasteAtmosphereComponent {
  cards: AtmosphereCard[] = [
    {
      icon: 'music',
      title: 'Live Music',
      description: 'Friday and Saturday nights feature live acoustic performances and DJ sets after 9pm'
    },
    {
      icon: 'cocktail',
      title: 'Craft Cocktails',
      description: 'Expertly crafted cocktails using premium spirits and fresh local ingredients'
    },
    {
      icon: 'dining',
      title: 'Fine Dining',
      description: 'Elevated Sri Lankan fusion cuisine with international influences'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'music':
        return 'M9 18V5l12-2v13 M6 18a3 3 0 100-6 3 3 0 000 6z M18 16a3 3 0 100-6 3 3 0 000 6z';
      case 'cocktail':
        return 'M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3 M10 1v3 M14 1v3';
      case 'dining':
        return 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
      default:
        return '';
    }
  }
}