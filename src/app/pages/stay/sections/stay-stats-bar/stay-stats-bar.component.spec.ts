import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayStatsBarComponent } from './stay-stats-bar.component';

describe('StayStatsBarComponent', () => {
  let component: StayStatsBarComponent;
  let fixture: ComponentFixture<StayStatsBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayStatsBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayStatsBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
