import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteReservationComponent } from './taste-reservation.component';

describe('TasteReservationComponent', () => {
  let component: TasteReservationComponent;
  let fixture: ComponentFixture<TasteReservationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteReservationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteReservationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
