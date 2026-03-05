import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateHeroComponent } from './celebrate-hero.component';

describe('CelebrateHeroComponent', () => {
  let component: CelebrateHeroComponent;
  let fixture: ComponentFixture<CelebrateHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
