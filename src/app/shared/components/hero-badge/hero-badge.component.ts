import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { IconComponent, IconName } from '../icon/icon.component';

@Component({
  selector: 'app-hero-badge',
  imports: [NgClass, IconComponent],
  templateUrl: './hero-badge.component.html',
  styleUrl: './hero-badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroBadgeComponent {
  @Input({ required: true }) text!: string;
  @Input() icon: IconName | '' = '';
  @Input() pulse: boolean = true;
  @Input() variant: 'gradient' | 'outline' | 'solid' = 'gradient';
}