import { Component } from '@angular/core';
import { Move, MoveType } from '../../move/move/move';

@Component({
  selector: 'app-move-sequence',
  imports: [Move],
  templateUrl: './move-sequence-component.html',
  styleUrl: './move-sequence-component.css',
})
export class MoveSequenceComponent {
  MoveType = MoveType;

}
