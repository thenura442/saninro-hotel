import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteMenuSectionComponent } from './taste-menu-section.component';

describe('TasteMenuSectionComponent', () => {
  let component: TasteMenuSectionComponent;
  let fixture: ComponentFixture<TasteMenuSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteMenuSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteMenuSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
