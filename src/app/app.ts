import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Player } from './shared/models/player';
import { PlayerProfile } from './shared/components/player-profile/player-profile';
import { FightAnimation } from './shared/components/fight-animation/fight-animation';
import { resolveFight } from './shared/models/fight';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlayerProfile, FightAnimation],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('shi-fu-mi');
  player1: Player = new Player('Player1', 'avatars/default-avatar.png', [
    'rock',
    'rock',
    'paper',
    'scissors',
  ]);
  player2: Player = new Player('Player2', 'avatars/adventurer.png', [
    'paper',
    'scissors',
    'rock',
    'rock',
  ]);
  fightResult = resolveFight(this.player1, this.player2);

  constructor() {
    console.log(`winner is ${this.fightResult.winner}`);
  }
}
