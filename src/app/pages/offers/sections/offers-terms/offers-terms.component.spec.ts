import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffersTermsComponent } from './offers-terms.component';

describe('OffersTermsComponent', () => {
  let component: OffersTermsComponent;
  let fixture: ComponentFixture<OffersTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffersTermsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffersTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
