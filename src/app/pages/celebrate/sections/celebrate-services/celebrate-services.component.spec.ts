import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateServicesComponent } from './celebrate-services.component';

describe('CelebrateServicesComponent', () => {
  let component: CelebrateServicesComponent;
  let fixture: ComponentFixture<CelebrateServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
