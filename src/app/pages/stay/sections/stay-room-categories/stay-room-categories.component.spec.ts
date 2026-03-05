import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StayRoomCategoriesComponent } from './stay-room-categories.component';

describe('StayRoomCategoriesComponent', () => {
  let component: StayRoomCategoriesComponent;
  let fixture: ComponentFixture<StayRoomCategoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StayRoomCategoriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StayRoomCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
