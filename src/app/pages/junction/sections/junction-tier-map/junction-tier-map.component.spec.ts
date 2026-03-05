import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionTierMapComponent } from './junction-tier-map.component';

describe('JunctionTierMapComponent', () => {
  let component: JunctionTierMapComponent;
  let fixture: ComponentFixture<JunctionTierMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionTierMapComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionTierMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
