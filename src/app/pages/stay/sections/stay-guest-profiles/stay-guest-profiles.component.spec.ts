import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayGuestProfilesComponent } from './stay-guest-profiles.component';

describe('StayGuestProfilesComponent', () => {
  let component: StayGuestProfilesComponent;
  let fixture: ComponentFixture<StayGuestProfilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayGuestProfilesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayGuestProfilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
