import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSectionBreakComponent } from './home-section-break.component';

describe('HomeSectionBreakComponent', () => {
  let component: HomeSectionBreakComponent;
  let fixture: ComponentFixture<HomeSectionBreakComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSectionBreakComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeSectionBreakComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
