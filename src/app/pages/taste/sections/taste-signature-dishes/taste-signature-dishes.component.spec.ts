import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteSignatureDishesComponent } from './taste-signature-dishes.component';

describe('TasteSignatureDishesComponent', () => {
  let component: TasteSignatureDishesComponent;
  let fixture: ComponentFixture<TasteSignatureDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteSignatureDishesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteSignatureDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
