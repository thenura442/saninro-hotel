import { Component } from '@angular/core';

interface MarqueeItem {
  route: string;
  time: string;
}

@Component({
  selector: 'app-junction-marquee',
  imports: [],
  templateUrl: './junction-marquee.component.html',
  styleUrl: './junction-marquee.component.scss'
})
export class JunctionMarqueeComponent {
  items: MarqueeItem[] = [
    { route: 'CMB Airport → Saninro', time: '40 MIN' },
    { route: 'Saninro → Ragama Station', time: '100M WALK' },
    { route: 'Ragama → Ella', time: '8-9 HRS' },
    { route: 'Ragama → Kandy', time: '2.5 HRS' }
  ];
}