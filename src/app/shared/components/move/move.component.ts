import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MoveType } from '../../models/move.model';

@Component({
  selector: 'app-move',
  imports: [],
  templateUrl: './move.component.html',
  styleUrl: './move.component.css',
})
export class Move {
  @Input({required: true}) moveType: MoveType = 'rock';
  @Input() selected: boolean = false;
  @Output() clicked = new EventEmitter<MoveType>();
  
  get iconPath(): string {
    return `icons/${this.moveType}.png`;
  }

  onClick(): void {
    this.clicked.emit(this.moveType);
  }


}
