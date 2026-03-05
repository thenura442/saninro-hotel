import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffersNewsletterComponent } from './offers-newsletter.component';

describe('OffersNewsletterComponent', () => {
  let component: OffersNewsletterComponent;
  let fixture: ComponentFixture<OffersNewsletterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffersNewsletterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffersNewsletterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
