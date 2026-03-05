import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisPartnerServicesComponent } from './oasis-partner-services.component';

describe('OasisPartnerServicesComponent', () => {
  let component: OasisPartnerServicesComponent;
  let fixture: ComponentFixture<OasisPartnerServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisPartnerServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisPartnerServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
