import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactQuickInfoComponent } from './contact-quick-info.component';

describe('ContactQuickInfoComponent', () => {
  let component: ContactQuickInfoComponent;
  let fixture: ComponentFixture<ContactQuickInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactQuickInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactQuickInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
