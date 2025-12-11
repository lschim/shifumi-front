import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FightAnimation } from './fight-animation';

describe('FightAnimation', () => {
  let component: FightAnimation;
  let fixture: ComponentFixture<FightAnimation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FightAnimation],
    }).compileComponents();

    fixture = TestBed.createComponent(FightAnimation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
