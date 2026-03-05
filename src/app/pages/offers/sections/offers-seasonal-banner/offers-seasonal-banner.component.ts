import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-offers-seasonal-banner',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './offers-seasonal-banner.component.html',
  styleUrl: './offers-seasonal-banner.component.scss'
})
export class OffersSeasonalBannerComponent {
  promoCode = 'SUMMER2024';
}