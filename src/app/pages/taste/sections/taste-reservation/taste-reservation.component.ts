import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface ReservationInfo {
  icon: string;
  title: string;
  detail: string;
}

interface ReservationForm {
  date: string;
  timeSlot: string;
  guests: string;
  phone: string;
  specialRequests: string;
}

@Component({
  selector: 'app-taste-reservation',
  imports: [FormsModule, FadeInDirective],
  templateUrl: './taste-reservation.component.html',
  styleUrl: './taste-reservation.component.scss'
})
export class TasteReservationComponent {
  isSubmitting = signal<boolean>(false);

  formData: ReservationForm = {
    date: '',
    timeSlot: '',
    guests: '',
    phone: '',
    specialRequests: ''
  };

  infoItems: ReservationInfo[] = [
    {
      icon: 'clock',
      title: 'Opening Hours',
      detail: 'Lunch: 12pm – 3pm | Dinner: 6pm – 11pm'
    },
    {
      icon: 'phone',
      title: 'Direct Line',
      detail: '+94 11 295 8889'
    },
    {
      icon: 'location',
      title: 'Location',
      detail: '7th Floor, Saninro Hotel, Ragama'
    }
  ];

  timeSlots = [
    { value: 'lunch', label: 'Lunch (12pm – 3pm)' },
    { value: 'dinner-early', label: 'Early Dinner (6pm – 8pm)' },
    { value: 'dinner-late', label: 'Late Dinner (8pm – 11pm)' }
  ];

  guestOptions = [
    { value: '2', label: '2 People' },
    { value: '4', label: '4 People' },
    { value: '6', label: '6 People' },
    { value: '8', label: '8 People' },
    { value: '10', label: '10 People' }
  ];

  getIconPath(icon: string): string {
    switch (icon) {
      case 'clock':
        return 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6v6l4 2';
      case 'phone':
        return 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z';
      case 'location':
        return 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 10m-3 0a3 3 0 106 0 3 3 0 00-6 0';
      default:
        return '';
    }
  }

  onSubmit(): void {
    if (this.isSubmitting()) return;

    this.isSubmitting.set(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Reservation submitted:', this.formData);
      this.isSubmitting.set(false);
      
      // Reset form
      this.formData = {
        date: '',
        timeSlot: '',
        guests: '',
        phone: '',
        specialRequests: ''
      };
      
      // Show success message (you could use a toast service here)
      alert('Reservation request submitted successfully! We will contact you to confirm.');
    }, 1500);
  }
}