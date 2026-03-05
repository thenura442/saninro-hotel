import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

@Component({
  selector: 'app-offers-newsletter',
  imports: [FormsModule, FadeInDirective],
  templateUrl: './offers-newsletter.component.html',
  styleUrl: './offers-newsletter.component.scss'
})
export class OffersNewsletterComponent {
  email = '';
  isSubmitting = signal<boolean>(false);
  isSubscribed = signal<boolean>(false);

  onSubmit(): void {
    if (this.isSubmitting() || !this.email) return;

    this.isSubmitting.set(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Newsletter subscription:', this.email);
      this.isSubmitting.set(false);
      this.isSubscribed.set(true);
      this.email = '';

      // Reset success message after 5 seconds
      setTimeout(() => {
        this.isSubscribed.set(false);
      }, 5000);
    }, 1000);
  }
}