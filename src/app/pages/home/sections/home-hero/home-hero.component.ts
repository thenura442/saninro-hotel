import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface HeroBadge {
  icon: string;
  distance: string;
  label: string;
}

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink],
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.scss'
})
export class HomeHeroComponent {
  badges: HeroBadge[] = [
    {
      icon: 'clock',
      distance: '100m',
      label: 'Ragama Station'
    },
    {
      icon: 'university',
      distance: '200m',
      label: 'Medical Faculty'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'clock':
        return 'M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0 M12 6v6l4 2';
      case 'university':
        return 'M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c0 2 6 3 6 3s6-1 6-3v-5';
      default:
        return '';
    }
  }
}