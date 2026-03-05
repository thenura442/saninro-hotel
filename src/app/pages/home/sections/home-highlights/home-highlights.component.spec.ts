import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeHighlightsComponent } from './home-highlights.component';

describe('HomeHighlightsComponent', () => {
  let component: HomeHighlightsComponent;
  let fixture: ComponentFixture<HomeHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeHighlightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
