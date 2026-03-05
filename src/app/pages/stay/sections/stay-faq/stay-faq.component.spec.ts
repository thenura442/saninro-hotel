import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayFaqComponent } from './stay-faq.component';

describe('StayFaqComponent', () => {
  let component: StayFaqComponent;
  let fixture: ComponentFixture<StayFaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayFaqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
