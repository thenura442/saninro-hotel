import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionHeroComponent } from './junction-hero.component';

describe('JunctionHeroComponent', () => {
  let component: JunctionHeroComponent;
  let fixture: ComponentFixture<JunctionHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
