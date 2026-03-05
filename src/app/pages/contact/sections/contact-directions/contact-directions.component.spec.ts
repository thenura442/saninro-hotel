import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactDirectionsComponent } from './contact-directions.component';

describe('ContactDirectionsComponent', () => {
  let component: ContactDirectionsComponent;
  let fixture: ComponentFixture<ContactDirectionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactDirectionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactDirectionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
