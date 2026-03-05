import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayExtendedStayComponent } from './stay-extended-stay.component';

describe('StayExtendedStayComponent', () => {
  let component: StayExtendedStayComponent;
  let fixture: ComponentFixture<StayExtendedStayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayExtendedStayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayExtendedStayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
