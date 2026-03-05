import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionScheduleComponent } from './junction-schedule.component';

describe('JunctionScheduleComponent', () => {
  let component: JunctionScheduleComponent;
  let fixture: ComponentFixture<JunctionScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionScheduleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
