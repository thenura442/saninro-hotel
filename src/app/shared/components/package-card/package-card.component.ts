import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';
import { CtaButtonComponent } from '../cta-button/cta-button.component';
import { FadeInDirective } from '../../directives/fade-in/fade-in.directive';

export interface PackageInclusion {
  text: string;
  included: boolean;
}

export interface PackageData {
  id: string;
  name: string;
  tagline?: string;
  description?: string;
  price: number;
  priceUnit?: string;
  originalPrice?: number;
  inclusions: PackageInclusion[];
  highlighted?: boolean;
  ctaLabel?: string;
  ctaLink?: string;
}

@Component({
  selector: 'app-package-card',
  imports: [
    NgClass,
    RouterLink,
    IconComponent,
    CtaButtonComponent,
    FadeInDirective
  ],
  templateUrl: './package-card.component.html',
  styleUrl: './package-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PackageCardComponent {
  @Input({ required: true }) package!: PackageData;
  @Input() animated: boolean = true;
  @Input() dark: boolean = false;
}