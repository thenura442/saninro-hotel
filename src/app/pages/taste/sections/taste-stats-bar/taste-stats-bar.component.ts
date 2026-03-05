import { Component } from '@angular/core';

interface Stat {
  number: string;
  label: string;
}

@Component({
  selector: 'app-taste-stats-bar',
  imports: [],
  templateUrl: './taste-stats-bar.component.html',
  styleUrl: './taste-stats-bar.component.scss'
})
export class TasteStatsBarComponent {
  stats: Stat[] = [
    { number: '7th', label: 'Floor' },
    { number: '360°', label: 'Panoramic Views' },
    { number: '50+', label: 'Cocktails & Mocktails' },
    { number: '12-11', label: 'Open Daily' }
  ];
}