import { Component, EventEmitter, Output } from '@angular/core';
import { Move } from "../move/move.component";
import { MOVES, MoveType } from '../../models/move.model';

@Component({
  selector: 'app-move-selector',
  imports: [Move],
  templateUrl: './move-selector.html',
  styleUrl: './move-selector.css',
})
export class MoveSelector {
  @Output() selectedMove = new EventEmitter<MoveType>();
  MOVES = MOVES;

  clickedAMove(move: MoveType): void {
    this.selectedMove.emit(move);
  }
}