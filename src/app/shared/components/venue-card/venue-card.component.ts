import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { CtaButtonComponent } from '../cta-button/cta-button.component';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';
import { LazyLoadDirective } from '../../directives/lazy-load/lazy-load.directive';
import { MediaService } from '../../../core/services/media/media.service';

export interface VenueData {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  image: string;
  capacity?: number;
  area?: string;
  features?: string[];
  idealFor?: string[];
  priceFrom?: number;
}

@Component({
  selector: 'app-venue-card',
  imports: [
    NgClass,
    RouterLink,
    IconComponent,
    CtaButtonComponent,
    FadeInDirective,
    LazyLoadDirective
  ],
  templateUrl: './venue-card.component.html',
  styleUrl: './venue-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VenueCardComponent {
  @Input({ required: true }) venue!: VenueData;
  @Input() variant: 'default' | 'large' = 'default';
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;

  constructor(private mediaService: MediaService) {}

  get optimizedImage(): string {
    return this.mediaService.getImageUrl(this.venue.image, {
      width: this.variant === 'large' ? 1000 : 600,
      crop: 'fill'
    });
  }

  get displayFeatures(): string[] {
    return this.venue.features?.slice(0, 4) || [];
  }

  get displayIdealFor(): string[] {
    return this.venue.idealFor?.slice(0, 3) || [];
  }
}