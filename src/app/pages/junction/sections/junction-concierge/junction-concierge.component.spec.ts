import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionConciergeComponent } from './junction-concierge.component';

describe('JunctionConciergeComponent', () => {
  let component: JunctionConciergeComponent;
  let fixture: ComponentFixture<JunctionConciergeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionConciergeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionConciergeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
