import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';

export type IconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up'
  | 'arrow-down'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-up'
  | 'chevron-down'
  | 'x'
  | 'menu'
  | 'phone'
  | 'email'
  | 'location'
  | 'clock'
  | 'calendar'
  | 'users'
  | 'user'
  | 'star'
  | 'heart'
  | 'check'
  | 'plus'
  | 'minus'
  | 'play'
  | 'pause'
  | 'volume'
  | 'mute'
  | 'expand'
  | 'compress'
  | 'external'
  | 'download'
  | 'upload'
  | 'share'
  | 'copy'
  | 'edit'
  | 'trash'
  | 'search'
  | 'filter'
  | 'settings'
  | 'info'
  | 'warning'
  | 'error'
  | 'success'
  | 'wifi'
  | 'parking'
  | 'pool'
  | 'restaurant'
  | 'spa'
  | 'gym'
  | 'ac'
  | 'tv'
  | 'coffee'
  | 'bed'
  | 'bath'
  | 'train'
  | 'car'
  | 'plane'
  | 'tuktuk'
  | 'walk'
  | 'instagram'
  | 'facebook'
  | 'twitter'
  | 'whatsapp'
  | 'tripadvisor';

@Component({
  selector: 'app-icon',
  imports: [NgClass],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
  @Input() size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() color: string = 'currentColor';
  @Input() strokeWidth: number = 1.5;

  get sizeClass(): string {
    return `icon-${this.size}`;
  }
}