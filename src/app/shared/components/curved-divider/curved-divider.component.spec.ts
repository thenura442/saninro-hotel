import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurvedDividerComponent } from './curved-divider.component';

describe('CurvedDividerComponent', () => {
  let component: CurvedDividerComponent;
  let fixture: ComponentFixture<CurvedDividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurvedDividerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurvedDividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
