import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, timeout } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

export interface FormData {
  [key: string]: string | number | boolean;
}

export interface FormResponse {
  success: boolean;
  message: string;
}

export type FormType = 'contact' | 'reservation' | 'wedding' | 'newsletter';

@Injectable({
  providedIn: 'root'
})
export class FormService {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  /**
   * Submit form to webhook
   */
  submit(formType: FormType, data: FormData): Observable<FormResponse> {
    if (!environment.formWebhookUrl) {
      console.warn('Form webhook URL not configured');
      return of({ success: true, message: 'Form submitted (dev mode)' });
    }

    const payload = {
      type: formType,
      timestamp: new Date().toISOString(),
      source: this.isBrowser ? window.location.href : '',
      data
    };

    return this.http
      .post<FormResponse>(environment.formWebhookUrl, payload)
      .pipe(
        timeout(10000),
        map((response) => ({
          success: true,
          message: response.message || 'Form submitted successfully'
        })),
        catchError((error) => {
          console.error('Form submission error:', error);
          return throwError(() => ({
            success: false,
            message: 'Failed to submit form. Please try again.'
          }));
        })
      );
  }

  /**
   * Open WhatsApp with pre-filled message
   */
  openWhatsApp(message: string): void {
    if (!this.isBrowser) return;

    const phone = environment.whatsapp.replace(/[^0-9]/g, '');
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;
    
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /**
   * Generate WhatsApp message for reservation
   */
  generateReservationMessage(data: {
    name: string;
    date: string;
    guests: number;
    type?: string;
  }): string {
    return `Hello Saninro Hotel,

I would like to make a reservation:

Name: ${data.name}
Date: ${data.date}
Guests: ${data.guests}
${data.type ? `Type: ${data.type}` : ''}

Please confirm availability.

Thank you!`;
  }

  /**
   * Generate WhatsApp message for wedding inquiry
   */
  generateWeddingMessage(data: {
    name: string;
    date: string;
    guests: number;
    venue?: string;
  }): string {
    return `Hello Saninro Hotel,

I am interested in hosting a wedding at your venue:

Name: ${data.name}
Preferred Date: ${data.date}
Expected Guests: ${data.guests}
${data.venue ? `Preferred Venue: ${data.venue}` : ''}

Please contact me with more details.

Thank you!`;
  }

  /**
   * Validate email format
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate phone format (Sri Lankan)
   */
  isValidPhone(phone: string): boolean {
    const phoneRegex = /^(?:\+94|0)?[0-9]{9,10}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  /**
   * Format phone number
   */
  formatPhone(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.startsWith('94')) {
      return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
    }
    
    if (cleaned.startsWith('0')) {
      return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    }
    
    return phone;
  }
}