import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoveSelector } from './move-selector';

describe('MoveSelectorComponent', () => {
  let component: MoveSelector;
  let fixture: ComponentFixture<MoveSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoveSelector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoveSelector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
