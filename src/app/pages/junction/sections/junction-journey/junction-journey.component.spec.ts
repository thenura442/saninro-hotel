import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionJourneyComponent } from './junction-journey.component';

describe('JunctionJourneyComponent', () => {
  let component: JunctionJourneyComponent;
  let fixture: ComponentFixture<JunctionJourneyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionJourneyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionJourneyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
