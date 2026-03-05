import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { CtaButtonComponent } from '../cta-button/cta-button.component';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';
import { LazyLoadDirective } from '../../directives/lazy-load/lazy-load.directive';
import { MediaService } from '../../../core/services/media/media.service';

export interface OfferData {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  originalPrice?: number;
  discountedPrice?: number;
  discountPercent?: number;
  validUntil?: string;
  tags?: string[];
  ctaLabel?: string;
  ctaLink?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-offer-card',
  imports: [
    NgClass,
    RouterLink,
    IconComponent,
    CtaButtonComponent,
    FadeInDirective,
    LazyLoadDirective
  ],
  templateUrl: './offer-card.component.html',
  styleUrl: './offer-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OfferCardComponent {
  @Input({ required: true }) offer!: OfferData;
  @Input() variant: 'default' | 'compact' | 'featured' = 'default';
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;

  constructor(private mediaService: MediaService) {}

  get optimizedImage(): string {
    const size = this.variant === 'featured' ? 800 : this.variant === 'compact' ? 400 : 600;
    return this.mediaService.getImageUrl(this.offer.image, {
      width: size,
      crop: 'fill'
    });
  }

  get placeholderImage(): string {
    return this.mediaService.getImageUrl(this.offer.image, {
      width: 20,
      quality: 10
    });
  }

  get hasDiscount(): boolean {
    return !!(this.offer.discountPercent || (this.offer.originalPrice && this.offer.discountedPrice));
  }

  get displayTags(): string[] {
    return this.offer.tags?.slice(0, 3) || [];
  }
}