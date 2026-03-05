import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactDistancesComponent } from './contact-distances.component';

describe('ContactDistancesComponent', () => {
  let component: ContactDistancesComponent;
  let fixture: ComponentFixture<ContactDistancesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactDistancesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactDistancesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
