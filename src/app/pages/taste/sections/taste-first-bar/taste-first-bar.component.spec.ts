import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteFirstBarComponent } from './taste-first-bar.component';

describe('TasteFirstBarComponent', () => {
  let component: TasteFirstBarComponent;
  let fixture: ComponentFixture<TasteFirstBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteFirstBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteFirstBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
