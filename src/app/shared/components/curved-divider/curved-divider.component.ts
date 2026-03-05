import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-curved-divider',
  imports: [NgClass],
  templateUrl: './curved-divider.component.html',
  styleUrl: './curved-divider.component.scss'
})
export class CurvedDividerComponent {
  @Input() background: 'dark' | 'light' | 'soft' = 'dark';
  @Input() curveColor: 'white' | 'dark' | 'soft' = 'white';
  @Input() direction: 'up' | 'down' = 'up';

  get backgroundClass(): string {
    return `bg-${this.background}`;
  }

  get curveColorValue(): string {
    switch (this.curveColor) {
      case 'white':
        return '#FFFFFF';
      case 'dark':
        return '#121212';
      case 'soft':
        return '#F8F8F8';
      default:
        return '#FFFFFF';
    }
  }
}