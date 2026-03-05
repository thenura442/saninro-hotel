import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasteStatsBarComponent } from './taste-stats-bar.component';

describe('TasteStatsBarComponent', () => {
  let component: TasteStatsBarComponent;
  let fixture: ComponentFixture<TasteStatsBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TasteStatsBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasteStatsBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
