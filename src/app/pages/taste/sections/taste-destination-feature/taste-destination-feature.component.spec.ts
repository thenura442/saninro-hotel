import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteDestinationFeatureComponent } from './taste-destination-feature.component';

describe('TasteDestinationFeatureComponent', () => {
  let component: TasteDestinationFeatureComponent;
  let fixture: ComponentFixture<TasteDestinationFeatureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteDestinationFeatureComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteDestinationFeatureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
