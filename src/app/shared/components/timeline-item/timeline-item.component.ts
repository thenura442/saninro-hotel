import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { IconComponent, IconName } from '../icon/icon.component';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';

export interface TimelineItemData {
  id: string;
  time: string;
  title: string;
  description?: string;
  icon?: IconName;
  highlight?: boolean;
}

@Component({
  selector: 'app-timeline-item',
  imports: [NgClass, IconComponent, FadeInDirective],
  templateUrl: './timeline-item.component.html',
  styleUrl: './timeline-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TimelineItemComponent {
  @Input({ required: true }) item!: TimelineItemData;
  @Input() position: 'left' | 'right' | 'alternate' = 'left';
  @Input() index: number = 0;
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;

  get isRight(): boolean {
    if (this.position === 'alternate') {
      return this.index % 2 !== 0;
    }
    return this.position === 'right';
  }
}