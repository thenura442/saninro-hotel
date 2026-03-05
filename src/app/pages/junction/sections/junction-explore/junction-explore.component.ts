import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface ExploreItem {
  icon: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'app-junction-explore',
  imports: [FadeInDirective],
  templateUrl: './junction-explore.component.html',
  styleUrl: './junction-explore.component.scss'
})
export class JunctionExploreComponent {
  items: ExploreItem[] = [
    {
      icon: 'shrine',
      title: 'Basilica of Our Lady of Lanka',
      detail: 'National Shrine · 2km drive'
    },
    {
      icon: 'market',
      title: 'Ragama Local Market',
      detail: 'Authentic street food · 5 min walk'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'shrine':
        return 'M18 2H6a2 2 0 00-2 2v16l8-4 8 4V4a2 2 0 00-2-2z';
      case 'market':
        return 'M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z M3 6h18 M16 10a4 4 0 01-8 0';
      default:
        return '';
    }
  }
}