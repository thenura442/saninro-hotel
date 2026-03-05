import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeLocationStripComponent } from './home-location-strip.component';

describe('HomeLocationStripComponent', () => {
  let component: HomeLocationStripComponent;
  let fixture: ComponentFixture<HomeLocationStripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeLocationStripComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeLocationStripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
