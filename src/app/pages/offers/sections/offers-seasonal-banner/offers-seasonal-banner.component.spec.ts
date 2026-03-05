import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffersSeasonalBannerComponent } from './offers-seasonal-banner.component';

describe('OffersSeasonalBannerComponent', () => {
  let component: OffersSeasonalBannerComponent;
  let fixture: ComponentFixture<OffersSeasonalBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffersSeasonalBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffersSeasonalBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
