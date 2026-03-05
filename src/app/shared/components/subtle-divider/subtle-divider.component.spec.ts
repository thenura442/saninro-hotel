import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubtleDividerComponent } from './subtle-divider.component';

describe('SubtleDividerComponent', () => {
  let component: SubtleDividerComponent;
  let fixture: ComponentFixture<SubtleDividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubtleDividerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubtleDividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
