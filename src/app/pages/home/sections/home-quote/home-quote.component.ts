import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-home-quote',
  imports: [FadeInDirective],
  templateUrl: './home-quote.component.html',
  styleUrl: './home-quote.component.scss'
})
export class HomeQuoteComponent {
  headline = {
    text: '"The perfect pause before the mountains"',
    source: 'Condé Nast Traveler'
  };

  testimonial = {
    quote: "We arrived exhausted from the flight. Left completely restored for Ella. The room was perfect—quiet, dark when we needed it, and that shower might be the best in Sri Lanka.",
    author: 'James & Sarah',
    location: 'London, UK'
  };
}