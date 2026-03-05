import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisRefreshmentsComponent } from './oasis-refreshments.component';

describe('OasisRefreshmentsComponent', () => {
  let component: OasisRefreshmentsComponent;
  let fixture: ComponentFixture<OasisRefreshmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisRefreshmentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisRefreshmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
