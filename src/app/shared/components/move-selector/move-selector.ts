import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  inject,
  Input,
  Output,
} from '@angular/core';
import { Move } from '../move/move';
import { MOVES, MoveType } from '../../models/move.model';

@Component({
  selector: 'app-move-selector',
  imports: [Move],
  templateUrl: './move-selector.html',
  styleUrl: './move-selector.css',
})
export class MoveSelector {
  @Input() x = 0;
  @Input() y = 0;
  @Output() selectedMove = new EventEmitter<MoveType>();
  @Output() closed = new EventEmitter<void>();
  MOVES = MOVES;

  private el = inject(ElementRef);

  clickedAMove(move: MoveType): void {
    this.selectedMove.emit(move);
    this.closed.emit();
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.el.nativeElement.contains(event.target)) {
      this.closed.emit();
    }
  }
}
