import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayCtaComponent } from './stay-cta.component';

describe('StayCtaComponent', () => {
  let component: StayCtaComponent;
  let fixture: ComponentFixture<StayCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
