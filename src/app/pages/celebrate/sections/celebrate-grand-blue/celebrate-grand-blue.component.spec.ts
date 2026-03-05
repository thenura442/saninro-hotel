import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateGrandBlueComponent } from './celebrate-grand-blue.component';

describe('CelebrateGrandBlueComponent', () => {
  let component: CelebrateGrandBlueComponent;
  let fixture: ComponentFixture<CelebrateGrandBlueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateGrandBlueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateGrandBlueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
