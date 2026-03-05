import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffersFeaturedComponent } from './offers-featured.component';

describe('OffersFeaturedComponent', () => {
  let component: OffersFeaturedComponent;
  let fixture: ComponentFixture<OffersFeaturedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffersFeaturedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffersFeaturedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
