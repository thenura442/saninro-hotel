import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OasisHeroComponent } from './oasis-hero.component';

describe('OasisHeroComponent', () => {
  let component: OasisHeroComponent;
  let fixture: ComponentFixture<OasisHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OasisHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OasisHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
