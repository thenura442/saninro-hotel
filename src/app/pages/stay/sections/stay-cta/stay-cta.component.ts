import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-stay-cta',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './stay-cta.component.html',
  styleUrl: './stay-cta.component.scss'
})
export class StayCtaComponent {}