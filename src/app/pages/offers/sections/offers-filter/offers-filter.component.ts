import { Component, Input, Output, EventEmitter } from '@angular/core';

interface FilterTab {
  id: string;
  label: string;
}

@Component({
  selector: 'app-offers-filter',
  imports: [],
  templateUrl: './offers-filter.component.html',
  styleUrl: './offers-filter.component.scss'
})
export class OffersFilterComponent {
  @Input() activeFilter: string = 'all';
  @Output() filterChange = new EventEmitter<string>();

  filters: FilterTab[] = [
    { id: 'all', label: 'All Offers' },
    { id: 'stay', label: 'Stay' },
    { id: 'dining', label: 'Dining' },
    { id: 'pool', label: 'Pool & Wellness' },
    { id: 'events', label: 'Events' }
  ];

  setFilter(filterId: string): void {
    this.filterChange.emit(filterId);
  }

  isActive(filterId: string): boolean {
    return this.activeFilter === filterId;
  }
}