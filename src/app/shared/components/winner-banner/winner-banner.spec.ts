import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WinnerBanner } from './winner-banner';

describe('WinnerBanner', () => {
  let component: WinnerBanner;
  let fixture: ComponentFixture<WinnerBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WinnerBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(WinnerBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
