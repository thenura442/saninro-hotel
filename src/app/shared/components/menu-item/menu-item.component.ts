import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';
import { LazyLoadDirective } from '../../directives/lazy-load/lazy-load.directive';
import { MediaService } from '../../../core/services/media/media.service';

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  tags?: string[];
  dietary?: ('vegetarian' | 'vegan' | 'gluten-free' | 'spicy')[];
  featured?: boolean;
}

@Component({
  selector: 'app-menu-item',
  imports: [NgClass, FadeInDirective, LazyLoadDirective],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuItemComponent {
  @Input({ required: true }) item!: MenuItemData;
  @Input() variant: 'default' | 'compact' | 'with-image' = 'default';
  @Input() animated: boolean = true;
  @Input() dark: boolean = true; // Default dark for restaurant theme

  constructor(private mediaService: MediaService) {}

  get optimizedImage(): string {
    if (!this.item.image) return '';
    return this.mediaService.getImageUrl(this.item.image, {
      width: 150,
      height: 150,
      crop: 'fill'
    });
  }

  getDietaryLabel(dietary: string): string {
    const labels: Record<string, string> = {
      'vegetarian': 'V',
      'vegan': 'VG',
      'gluten-free': 'GF',
      'spicy': '🌶️'
    };
    return labels[dietary] || dietary;
  }

  getDietaryTitle(dietary: string): string {
    const titles: Record<string, string> = {
      'vegetarian': 'Vegetarian',
      'vegan': 'Vegan',
      'gluten-free': 'Gluten Free',
      'spicy': 'Spicy'
    };
    return titles[dietary] || dietary;
  }
}