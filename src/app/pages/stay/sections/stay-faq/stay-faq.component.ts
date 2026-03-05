import { Component, signal } from '@angular/core';
import { FadeInDirective } from '../../../../shared/directives/fade-in/fade-in.directive';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-stay-faq',
  imports: [FadeInDirective],
  templateUrl: './stay-faq.component.html',
  styleUrl: './stay-faq.component.scss'
})
export class StayFaqComponent {
  activeIndex = signal<number | null>(null);

  faqs: FaqItem[] = [
    {
      question: 'How far is the hotel from Ragama Station?',
      answer: "We're just 100 meters from Ragama Railway Station—a 2-minute walk. Perfect for catching early morning trains to Ella, Kandy, or anywhere on the Main Line."
    },
    {
      question: 'Can I get an early checkout for the Ella train?',
      answer: "Absolutely! We offer 4:30am early checkout for guests catching the 6:55am scenic train to Ella. We'll prepare a packed breakfast and can arrange a porter for your luggage."
    },
    {
      question: 'What hospitals are nearby?',
      answer: "The Medical Faculty is 200m away, Melsta Hospital is 400m, Leesons Hospital is 500m, and Ragama General Hospital is 600m. We're ideally located for medical visitors."
    },
    {
      question: 'What time is check-in and check-out?',
      answer: 'Standard check-in is from 2pm and check-out is at 11am. Early check-in and late check-out can be arranged based on availability—contact us in advance.'
    },
    {
      question: 'Do you offer airport transfers?',
      answer: 'Yes! Bandaranaike International Airport is 25km away (about 40 minutes). We offer complimentary airport pickup for direct bookings staying 2+ nights.'
    }
  ];

  toggleFaq(index: number): void {
    if (this.activeIndex() === index) {
      this.activeIndex.set(null);
    } else {
      this.activeIndex.set(index);
    }
  }

  isActive(index: number): boolean {
    return this.activeIndex() === index;
  }
}