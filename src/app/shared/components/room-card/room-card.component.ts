import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '../icon/icon.component';
import { CtaButtonComponent } from '../cta-button/cta-button.component';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';
import { LazyLoadDirective } from '../../directives/lazy-load/lazy-load.directive';
import { MediaService } from '../../../core/services/media/media.service';

export interface RoomAmenity {
  icon: IconName;
  label: string;
}

export interface RoomData {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  image: string;
  price: number;
  priceUnit?: string;
  size?: string;
  maxGuests?: number;
  bedType?: string;
  amenities?: RoomAmenity[];
  featured?: boolean;
}

@Component({
  selector: 'app-room-card',
  imports: [
    NgClass,
    RouterLink,
    IconComponent,
    CtaButtonComponent,
    FadeInDirective,
    LazyLoadDirective
  ],
  templateUrl: './room-card.component.html',
  styleUrl: './room-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoomCardComponent {
  @Input({ required: true }) room!: RoomData;
  @Input() variant: 'default' | 'horizontal' | 'featured' = 'default';
  @Input() showPrice: boolean = true;
  @Input() showAmenities: boolean = true;
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;

  constructor(private mediaService: MediaService) {}

  get optimizedImage(): string {
    return this.mediaService.getImageUrl(this.room.image, {
      width: this.variant === 'featured' ? 800 : 600,
      height: this.variant === 'featured' ? 600 : 400,
      crop: 'fill'
    });
  }

  get placeholderImage(): string {
    return this.mediaService.getImageUrl(this.room.image, {
      width: 20,
      quality: 10
    });
  }

  get displayedAmenities(): RoomAmenity[] {
    return this.room.amenities?.slice(0, 4) || [];
  }
}