import { Component } from '@angular/core';

interface Term {
  text: string;
}

@Component({
  selector: 'app-offers-terms',
  imports: [],
  templateUrl: './offers-terms.component.html',
  styleUrl: './offers-terms.component.scss'
})
export class OffersTermsComponent {
  terms: Term[] = [
    { text: 'All offers subject to availability and blackout dates may apply during peak seasons.' },
    { text: 'Packages cannot be combined with other offers or discounts unless specified.' },
    { text: 'Book direct on our website or by phone to receive promotional pricing.' },
    { text: 'Cancellation policies vary by offer. See individual package details for specifics.' }
  ];
}