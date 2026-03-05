import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Rate {
  duration: string;
  discount: string;
}

@Component({
  selector: 'app-stay-extended-stay',
  imports: [FadeInDirective],
  templateUrl: './stay-extended-stay.component.html',
  styleUrl: './stay-extended-stay.component.scss'
})
export class StayExtendedStayComponent {
  rates: Rate[] = [
    { duration: 'Weekly Rate (7+ nights)', discount: '15% off' },
    { duration: 'Bi-weekly (14+ nights)', discount: '20% off' },
    { duration: 'Monthly (30+ nights)', discount: '30% off' }
  ];
}