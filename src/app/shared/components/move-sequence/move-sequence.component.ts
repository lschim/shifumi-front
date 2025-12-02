import { Component, Input } from '@angular/core';
import { Move } from '../move/move.component';
import { MoveType } from '../../models/move.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-move-sequence',
  imports: [Move, CommonModule],
  templateUrl: './move-sequence.component.html',
  styleUrl: './move-sequence.component.css',
})
export class MoveSequenceComponent {
  @Input({required: true}) moves: MoveType[] = [];

  selectedIndex: number = -1;

  moveSelected(index: number): void {
    this.selectedIndex = index;
  }
}
