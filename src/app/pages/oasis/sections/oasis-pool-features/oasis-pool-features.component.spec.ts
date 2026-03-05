import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisPoolFeaturesComponent } from './oasis-pool-features.component';

describe('OasisPoolFeaturesComponent', () => {
  let component: OasisPoolFeaturesComponent;
  let fixture: ComponentFixture<OasisPoolFeaturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisPoolFeaturesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisPoolFeaturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
