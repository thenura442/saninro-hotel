import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface LocationStat {
  number: string;
  unit: string;
  description: string;
}

@Component({
  selector: 'app-home-location-strip',
  imports: [FadeInDirective],
  templateUrl: './home-location-strip.component.html',
  styleUrl: './home-location-strip.component.scss'
})
export class HomeLocationStripComponent {
  stats: LocationStat[] = [
    {
      number: '40',
      unit: 'Minutes',
      description: 'Bandaranaike International Airport'
    },
    {
      number: '100',
      unit: 'Meters',
      description: 'Ragama Railway Station'
    },
    {
      number: '6:05',
      unit: 'AM Train',
      description: 'Catch the scenic route to Ella'
    },
    {
      number: '24',
      unit: 'Hour',
      description: 'Front desk & concierge'
    }
  ];
}