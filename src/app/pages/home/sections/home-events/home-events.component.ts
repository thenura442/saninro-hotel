import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-home-events',
  imports: [RouterLink, FadeInDirective],
  templateUrl: './home-events.component.html',
  styleUrl: './home-events.component.scss'
})
export class HomeEventsComponent {}