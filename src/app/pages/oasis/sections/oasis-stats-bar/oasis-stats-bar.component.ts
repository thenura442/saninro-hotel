import { Component } from '@angular/core';

interface Stat {
  number: string;
  label: string;
}

@Component({
  selector: 'app-oasis-stats-bar',
  imports: [],
  templateUrl: './oasis-stats-bar.component.html',
  styleUrl: './oasis-stats-bar.component.scss'
})
export class OasisStatsBarComponent {
  stats: Stat[] = [
    { number: '6am', label: 'Opens Daily' },
    { number: '25m', label: 'Pool Length' },
    { number: '28°C', label: 'Water Temp' },
    { number: '14hr', label: 'Daily Access' }
  ];
}