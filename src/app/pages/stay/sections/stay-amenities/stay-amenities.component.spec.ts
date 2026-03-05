import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayAmenitiesComponent } from './stay-amenities.component';

describe('StayAmenitiesComponent', () => {
  let component: StayAmenitiesComponent;
  let fixture: ComponentFixture<StayAmenitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayAmenitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayAmenitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
