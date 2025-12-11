import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FightBanner } from './fight-banner';

describe('FightBanner', () => {
  let component: FightBanner;
  let fixture: ComponentFixture<FightBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FightBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(FightBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
