import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunctionMarqueeComponent } from './junction-marquee.component';

describe('JunctionMarqueeComponent', () => {
  let component: JunctionMarqueeComponent;
  let fixture: ComponentFixture<JunctionMarqueeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunctionMarqueeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JunctionMarqueeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
