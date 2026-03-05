import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionExploreComponent } from './junction-explore.component';

describe('JunctionExploreComponent', () => {
  let component: JunctionExploreComponent;
  let fixture: ComponentFixture<JunctionExploreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionExploreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionExploreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
