import { Component, Input } from '@angular/core';
import { MoveType } from '../../models/move.model';

@Component({
  selector: 'app-move',
  imports: [],
  templateUrl: './move.component.html',
  styleUrl: './move.component.css',
})
export class Move {
  @Input({required: true}) moveType: MoveType = 'rock';

  get iconPath(): string {
    return `icons/${this.moveType}.png`;
  }
}
