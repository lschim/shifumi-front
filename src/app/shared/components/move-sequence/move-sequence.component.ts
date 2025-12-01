import { Component, Input } from '@angular/core';
import { Move } from '../move/move.component';
import { MoveType } from '../../models/move.model';

@Component({
  selector: 'app-move-sequence',
  imports: [Move],
  templateUrl: './move-sequence.component.html',
  styleUrl: './move-sequence.component.css',
})
export class MoveSequenceComponent {
  @Input() moves: MoveType[] = [];
}
