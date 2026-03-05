import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateEventTypesComponent } from './celebrate-event-types.component';

describe('CelebrateEventTypesComponent', () => {
  let component: CelebrateEventTypesComponent;
  let fixture: ComponentFixture<CelebrateEventTypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateEventTypesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateEventTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
