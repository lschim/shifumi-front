import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoveSequenceComponent } from './move-sequence-component';

describe('MoveSequence', () => {
  let component: MoveSequenceComponent;
  let fixture: ComponentFixture<MoveSequenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoveSequenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoveSequenceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
