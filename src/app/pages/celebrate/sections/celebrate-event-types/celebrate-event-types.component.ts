import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface EventType {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-celebrate-event-types',
  imports: [FadeInDirective],
  templateUrl: './celebrate-event-types.component.html',
  styleUrl: './celebrate-event-types.component.scss'
})
export class CelebrateEventTypesComponent {
  events: EventType[] = [
    {
      icon: 'wedding',
      title: 'Weddings',
      description: 'From intimate ceremonies to grand celebrations'
    },
    {
      icon: 'homecoming',
      title: 'Homecomings',
      description: 'Welcome loved ones in style'
    },
    {
      icon: 'corporate',
      title: 'Corporate Events',
      description: 'Conferences, launches, and team celebrations'
    },
    {
      icon: 'birthday',
      title: 'Birthday Parties',
      description: 'Milestone celebrations with a view'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'wedding':
        return 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z';
      case 'homecoming':
        return 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z';
      case 'corporate':
        return 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 7a4 4 0 100-8 4 4 0 000 8z';
      case 'birthday':
        return 'M3 4h18v18a2 2 0 01-2 2H5a2 2 0 01-2-2V4z M16 2v4 M8 2v4 M3 10h18';
      default:
        return '';
    }
  }
}