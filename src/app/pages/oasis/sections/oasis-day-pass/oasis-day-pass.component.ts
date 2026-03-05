import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface PriceRow {
  label: string;
  price: string;
}

interface IncludeItem {
  text: string;
}

@Component({
  selector: 'app-oasis-day-pass',
  imports: [FadeInDirective],
  templateUrl: './oasis-day-pass.component.html',
  styleUrl: './oasis-day-pass.component.scss'
})
export class OasisDayPassComponent {
  pricing: PriceRow[] = [
    { label: 'Adult Day Pass', price: 'Rs. 2,500' },
    { label: 'Child Day Pass (under 12)', price: 'Rs. 1,500' },
    { label: 'Family Pack (2 adults + 2 kids)', price: 'Rs. 7,000' }
  ];

  includes: IncludeItem[] = [
    { text: 'Full day pool access (6am-8pm)' },
    { text: 'Sun lounger & towel' },
    { text: 'Welcome drink' },
    { text: 'Changing room access' },
    { text: 'Poolside food ordering' },
    { text: 'Free WiFi' }
  ];
}