import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateInquiryComponent } from './celebrate-inquiry.component';

describe('CelebrateInquiryComponent', () => {
  let component: CelebrateInquiryComponent;
  let fixture: ComponentFixture<CelebrateInquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateInquiryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateInquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
