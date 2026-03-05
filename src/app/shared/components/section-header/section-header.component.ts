import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-section-header',
  imports: [NgClass, FadeInDirective],
  templateUrl: './section-header.component.html',
  styleUrl: './section-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SectionHeaderComponent {
  @Input() label: string = '';
  @Input({ required: true }) title!: string;
  @Input() subtitle: string = '';
  @Input() align: 'left' | 'center' | 'right' = 'center';
  @Input() dark: boolean = false;
  @Input() animated: boolean = true;
  @Input() maxWidth: string = '';
}