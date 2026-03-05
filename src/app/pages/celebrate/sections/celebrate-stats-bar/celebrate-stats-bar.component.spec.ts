import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateStatsBarComponent } from './celebrate-stats-bar.component';

describe('CelebrateStatsBarComponent', () => {
  let component: CelebrateStatsBarComponent;
  let fixture: ComponentFixture<CelebrateStatsBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateStatsBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateStatsBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
