import { Component, Input } from '@angular/core';
import { Move } from '../move/move';
import { MoveType } from '../../models/move.model';
import { CommonModule } from '@angular/common';
import { MoveSelector } from '../move-selector/move-selector';

@Component({
  selector: 'app-move-sequence',
  imports: [Move, CommonModule, MoveSelector],
  templateUrl: './move-sequence.html',
  styleUrl: './move-sequence.css',
})
export class MoveSequenceComponent {
  @Input({ required: true }) moves: MoveType[] = [];

  selectorX = 0;
  selectorY = 0;

  private selectedMoveToChange = -1;

  selectMoveToChange(event: { moveType: MoveType; x: number; y: number }, index: number): void {
    this.selectedMoveToChange = index;
    this.selectorX = event.x;
    this.selectorY = event.y;
  }

  selectedMoveNewValue(newMove: MoveType): void {
    if (this.selectedMoveToChange >= 0) {
      this.moves[this.selectedMoveToChange] = newMove;
    }
  }

  isMoveSelectedToChange(): boolean {
    return this.selectedMoveToChange >= 0;
  }

  getMoveSelectedToChange(): number {
    return this.selectedMoveToChange;
  }

  selectorClosed(): void {
    this.resetMoveSelection();
  }

  private resetMoveSelection(): void {
    this.selectedMoveToChange = -1;
  }
}
