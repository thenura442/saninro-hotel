import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeProximityComponent } from './home-proximity.component';

describe('HomeProximityComponent', () => {
  let component: HomeProximityComponent;
  let fixture: ComponentFixture<HomeProximityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeProximityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeProximityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
