import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface InfoItem {
  title: string;
  lines: string[];
}

@Component({
  selector: 'app-oasis-pool-info',
  imports: [FadeInDirective],
  templateUrl: './oasis-pool-info.component.html',
  styleUrl: './oasis-pool-info.component.scss'
})
export class OasisPoolInfoComponent {
  infoItems: InfoItem[] = [
    {
      title: 'Pool Hours',
      lines: ['6:00 AM – 8:00 PM', 'Open Daily']
    },
    {
      title: 'Reservations',
      lines: ['Walk-ins welcome', 'Groups should book ahead']
    },
    {
      title: 'Contact',
      lines: ['+94 11 295 8888', 'oasis@saninro.com']
    }
  ];
}