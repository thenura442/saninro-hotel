import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-home-intro',
  imports: [FadeInDirective],
  templateUrl: './home-intro.component.html',
  styleUrl: './home-intro.component.scss'
})
export class HomeIntroComponent {}