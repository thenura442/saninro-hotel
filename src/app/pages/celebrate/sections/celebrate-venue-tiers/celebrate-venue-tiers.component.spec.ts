import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateVenueTiersComponent } from './celebrate-venue-tiers.component';

describe('CelebrateVenueTiersComponent', () => {
  let component: CelebrateVenueTiersComponent;
  let fixture: ComponentFixture<CelebrateVenueTiersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateVenueTiersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateVenueTiersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
