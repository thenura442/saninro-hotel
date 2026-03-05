import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisWellnessPackagesComponent } from './oasis-wellness-packages.component';

describe('OasisWellnessPackagesComponent', () => {
  let component: OasisWellnessPackagesComponent;
  let fixture: ComponentFixture<OasisWellnessPackagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisWellnessPackagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisWellnessPackagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
