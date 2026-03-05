import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CelebrateGalleryComponent } from './celebrate-gallery.component';

describe('CelebrateGalleryComponent', () => {
  let component: CelebrateGalleryComponent;
  let fixture: ComponentFixture<CelebrateGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CelebrateGalleryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CelebrateGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
