import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteAtmosphereComponent } from './taste-atmosphere.component';

describe('TasteAtmosphereComponent', () => {
  let component: TasteAtmosphereComponent;
  let fixture: ComponentFixture<TasteAtmosphereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteAtmosphereComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteAtmosphereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
