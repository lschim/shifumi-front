import { Component, Input } from '@angular/core';
import { MoveSequenceComponent } from '../move-sequence/move-sequence';
import { Player } from '../../models/player.model';

@Component({
  selector: 'app-player-profile',
  imports: [MoveSequenceComponent],
  templateUrl: './player-profile.html',
  styleUrl: './player-profile.css',
})
export class PlayerProfile {
  @Input({ required: true }) player!: Player;
}
