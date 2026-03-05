import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteRooftopExperienceComponent } from './taste-rooftop-experience.component';

describe('TasteRooftopExperienceComponent', () => {
  let component: TasteRooftopExperienceComponent;
  let fixture: ComponentFixture<TasteRooftopExperienceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteRooftopExperienceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteRooftopExperienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
