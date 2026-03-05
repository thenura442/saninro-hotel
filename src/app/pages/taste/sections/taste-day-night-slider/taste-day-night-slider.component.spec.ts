import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteDayNightSliderComponent } from './taste-day-night-slider.component';

describe('TasteDayNightSliderComponent', () => {
  let component: TasteDayNightSliderComponent;
  let fixture: ComponentFixture<TasteDayNightSliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteDayNightSliderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteDayNightSliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
