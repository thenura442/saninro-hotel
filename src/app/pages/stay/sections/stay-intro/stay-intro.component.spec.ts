import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayIntroComponent } from './stay-intro.component';

describe('StayIntroComponent', () => {
  let component: StayIntroComponent;
  let fixture: ComponentFixture<StayIntroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayIntroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayIntroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
