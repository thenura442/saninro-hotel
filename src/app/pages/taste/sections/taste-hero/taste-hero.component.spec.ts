import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteHeroComponent } from './taste-hero.component';

describe('TasteHeroComponent', () => {
  let component: TasteHeroComponent;
  let fixture: ComponentFixture<TasteHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
