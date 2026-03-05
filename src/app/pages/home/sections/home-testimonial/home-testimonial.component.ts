import { Component } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface Testimonial {
  text: string;
  authorName: string;
  authorLocation: string;
  authorImage: string;
}

@Component({
  selector: 'app-home-testimonial',
  imports: [FadeInDirective],
  templateUrl: './home-testimonial.component.html',
  styleUrl: './home-testimonial.component.scss'
})
export class HomeTestimonialComponent {
  testimonial: Testimonial = {
    text: "Our wedding was everything we dreamed of. The team understood exactly what we wanted—elegant without being stuffy, memorable without the chaos. Those rooftop photos at sunset? Absolutely magical.",
    authorName: 'Priya & Ashan',
    authorLocation: 'Married at Saninro, March 2024',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=85'
  };
}