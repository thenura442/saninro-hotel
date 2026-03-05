import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-scroll-indicator',
  imports: [NgClass],
  templateUrl: './scroll-indicator.component.html',
  styleUrl: './scroll-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScrollIndicatorComponent {
  @Input() text: string = 'Scroll';
  @Input() variant: 'line' | 'mouse' | 'arrow' = 'line';
  @Input() light: boolean = true;
}