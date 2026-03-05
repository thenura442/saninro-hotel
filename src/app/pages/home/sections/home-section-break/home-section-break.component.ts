import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-home-section-break',
  imports: [],
  templateUrl: './home-section-break.component.html',
  styleUrl: './home-section-break.component.scss'
})
export class HomeSectionBreakComponent {
  @Input() text: string = 'Rest. Restore. Rise.';
}