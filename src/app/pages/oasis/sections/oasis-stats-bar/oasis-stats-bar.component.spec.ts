import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisStatsBarComponent } from './oasis-stats-bar.component';

describe('OasisStatsBarComponent', () => {
  let component: OasisStatsBarComponent;
  let fixture: ComponentFixture<OasisStatsBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisStatsBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisStatsBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
