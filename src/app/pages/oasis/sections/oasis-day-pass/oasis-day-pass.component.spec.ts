import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisDayPassComponent } from './oasis-day-pass.component';

describe('OasisDayPassComponent', () => {
  let component: OasisDayPassComponent;
  let fixture: ComponentFixture<OasisDayPassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisDayPassComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisDayPassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
