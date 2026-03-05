import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Highlight {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-taste-destination-feature',
  imports: [FadeInDirective],
  templateUrl: './taste-destination-feature.component.html',
  styleUrl: './taste-destination-feature.component.scss'
})
export class TasteDestinationFeatureComponent {
  highlights: Highlight[] = [
    { icon: 'people', label: 'Open to All' },
    { icon: 'calendar', label: 'Private Events' },
    { icon: 'clock', label: '12pm - 11pm' }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'people':
        return 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z';
      case 'calendar':
        return 'M3 4a2 2 0 012-2h14a2 2 0 012 2v18a2 2 0 01-2 2H5a2 2 0 01-2-2V4z M16 2v4 M8 2v4';
      case 'clock':
        return 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6v6l4 2';
      default:
        return '';
    }
  }
}