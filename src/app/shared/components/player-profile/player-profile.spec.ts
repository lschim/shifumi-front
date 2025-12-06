import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerProfile } from './player-profile';
import { Player } from '../../models/player';

describe('PlayerProfile', () => {
  let component: PlayerProfile;
  let fixture: ComponentFixture<PlayerProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayerProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayerProfile);

    component = fixture.componentInstance;
    component.player = new Player('Alice', '/assets/avatar.png', [
      'rock',
      'scissors',
      'rock',
      'paper',
    ]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
