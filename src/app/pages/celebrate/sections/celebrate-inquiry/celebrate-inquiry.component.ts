import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  expectedGuests: string;
}

interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-celebrate-inquiry',
  imports: [FormsModule, FadeInDirective],
  templateUrl: './celebrate-inquiry.component.html',
  styleUrl: './celebrate-inquiry.component.scss'
})
export class CelebrateInquiryComponent {
  isSubmitting = signal<boolean>(false);

  formData: InquiryForm = {
    name: '',
    email: '',
    phone: '',
    eventType: '',
    preferredDate: '',
    expectedGuests: ''
  };

  eventTypes: SelectOption[] = [
    { value: 'wedding-rooftop', label: 'Rooftop Wedding' },
    { value: 'wedding-ballroom', label: 'Grand Ballroom Wedding' },
    { value: 'wedding-garden', label: 'Garden Wedding' },
    { value: 'grand-blue', label: 'Grand Blue Package' },
    { value: 'homecoming', label: 'Homecoming' },
    { value: 'birthday', label: 'Birthday Party' },
    { value: 'corporate', label: 'Corporate Event' },
    { value: 'other', label: 'Other' }
  ];

  guestRanges: SelectOption[] = [
    { value: '30', label: 'Under 30' },
    { value: '60', label: '30 - 60' },
    { value: '100', label: '60 - 100' },
    { value: '150', label: '100 - 150' },
    { value: '200', label: '150 - 200' },
    { value: '250', label: '200 - 250' }
  ];

  onSubmit(): void {
    if (this.isSubmitting()) return;

    this.isSubmitting.set(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Inquiry submitted:', this.formData);
      this.isSubmitting.set(false);

      // Reset form
      this.formData = {
        name: '',
        email: '',
        phone: '',
        eventType: '',
        preferredDate: '',
        expectedGuests: ''
      };

      // Show success message
      alert('Thank you for your inquiry! Our events team will contact you within 24 hours.');
    }, 1500);
  }
}