import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateRooftopPhotosComponent } from './celebrate-rooftop-photos.component';

describe('CelebrateRooftopPhotosComponent', () => {
  let component: CelebrateRooftopPhotosComponent;
  let fixture: ComponentFixture<CelebrateRooftopPhotosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateRooftopPhotosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateRooftopPhotosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
