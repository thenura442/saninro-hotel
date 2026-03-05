import { Component } from '@angular/core';

interface Stat {
  number: string;
  label: string;
}

@Component({
  selector: 'app-celebrate-stats-bar',
  imports: [],
  templateUrl: './celebrate-stats-bar.component.html',
  styleUrl: './celebrate-stats-bar.component.scss'
})
export class CelebrateStatsBarComponent {
  stats: Stat[] = [
    { number: '250', label: 'Max Guests' },
    { number: '3', label: 'Unique Venues' },
    { number: '360°', label: 'Rooftop Views' },
    { number: '5+', label: 'Years Experience' }
  ];
}