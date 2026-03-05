import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisPoolInfoComponent } from './oasis-pool-info.component';

describe('OasisPoolInfoComponent', () => {
  let component: OasisPoolInfoComponent;
  let fixture: ComponentFixture<OasisPoolInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisPoolInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisPoolInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
