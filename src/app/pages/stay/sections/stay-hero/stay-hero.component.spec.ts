import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayHeroComponent } from './stay-hero.component';

describe('StayHeroComponent', () => {
  let component: StayHeroComponent;
  let fixture: ComponentFixture<StayHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
