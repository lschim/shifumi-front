import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MoveType } from './shared/models/move.model';
import { Player } from './shared/models/player.model';
import { PlayerProfile } from './shared/components/player-profile/player-profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlayerProfile],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('shi-fu-mi');
  moves: MoveType[] = ['rock', 'rock', 'paper', 'scissors'];
  player: Player = new Player('Player1', 'avatars/default-avatar.png', this.moves);
}
