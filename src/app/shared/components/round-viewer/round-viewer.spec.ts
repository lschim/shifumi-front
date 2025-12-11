import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoundViewer } from './round-viewer';

describe('RoundViewer', () => {
  let component: RoundViewer;
  let fixture: ComponentFixture<RoundViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoundViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(RoundViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
