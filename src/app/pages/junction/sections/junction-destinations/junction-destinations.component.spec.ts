import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionDestinationsComponent } from './junction-destinations.component';

describe('JunctionDestinationsComponent', () => {
  let component: JunctionDestinationsComponent;
  let fixture: ComponentFixture<JunctionDestinationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionDestinationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionDestinationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
