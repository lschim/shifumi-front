import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-move',
  imports: [],
  templateUrl: './move.html',
  styleUrl: './move.css',
})
export class Move {
  @Input({required: true}) moveType: MoveType = MoveType.Rock
  get icon(): string {
    return `./icons/${this.moveType}.png`;
  }
}
export enum MoveType {
  Rock = 'rock',
  Paper = 'paper',
  Scissors = 'scissors'
}
