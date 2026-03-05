import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface SubjectOption {
  value: string;
  label: string;
}

interface IntroItem {
  icon: string;
  text: string;
}

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, FadeInDirective],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {
  isSubmitting = signal<boolean>(false);
  isSubmitted = signal<boolean>(false);

  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  subjects: SubjectOption[] = [
    { value: '', label: 'What can we help with?' },
    { value: 'booking', label: 'Room Booking' },
    { value: 'wedding', label: 'Wedding / Events' },
    { value: 'dining', label: 'Restaurant Reservation' },
    { value: 'transport', label: 'Airport Transfer' },
    { value: 'feedback', label: 'Feedback' },
    { value: 'other', label: 'Something Else' }
  ];

  introItems: IntroItem[] = [
    {
      icon: 'clock',
      text: 'Response within 2 hours (8am-10pm)'
    },
    {
      icon: 'phone',
      text: 'Urgent? Call us at +94 11 295 8888'
    },
    {
      icon: 'whatsapp',
      text: 'WhatsApp: +94 77 295 8888'
    }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'clock':
        return 'M12 12m-10 0a10 10 0 1020 0 10 10 0 10-20 0 M12 6v6l4 2';
      case 'phone':
        return 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z';
      case 'whatsapp':
        return 'M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z';
      default:
        return '';
    }
  }

  onSubmit(): void {
    if (this.isSubmitting() || !this.isFormValid()) return;

    this.isSubmitting.set(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', this.formData);
      this.isSubmitting.set(false);
      this.isSubmitted.set(true);
      this.resetForm();

      // Reset success message after 5 seconds
      setTimeout(() => {
        this.isSubmitted.set(false);
      }, 5000);
    }, 1500);
  }

  private isFormValid(): boolean {
    return !!(
      this.formData.name &&
      this.formData.email &&
      this.formData.subject
    );
  }

  private resetForm(): void {
    this.formData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }
}