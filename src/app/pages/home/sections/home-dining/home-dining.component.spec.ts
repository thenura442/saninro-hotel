import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeDiningComponent } from './home-dining.component';

describe('HomeDiningComponent', () => {
  let component: HomeDiningComponent;
  let fixture: ComponentFixture<HomeDiningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeDiningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeDiningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
