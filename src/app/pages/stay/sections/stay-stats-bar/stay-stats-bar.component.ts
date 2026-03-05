import { Component } from '@angular/core';

interface Stat {
  number: string;
  label: string;
}

@Component({
  selector: 'app-stay-stats-bar',
  imports: [],
  templateUrl: './stay-stats-bar.component.html',
  styleUrl: './stay-stats-bar.component.scss'
})
export class StayStatsBarComponent {
  stats: Stat[] = [
    { number: '24', label: 'Rooms & Suites' },
    { number: '4', label: 'Room Categories' },
    { number: '1', label: 'Penthouse Suite' },
    { number: '24/7', label: 'Room Service' }
  ];
}