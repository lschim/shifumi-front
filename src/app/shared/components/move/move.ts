import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MoveType } from '../../models/move.model';

@Component({
  selector: 'app-move',
  imports: [],
  templateUrl: './move.html',
  styleUrl: './move.css',
})
export class Move {
  @Input({ required: true }) moveType: MoveType = 'rock';
  @Input() selected = false;
  @Output() clicked = new EventEmitter<{ moveType: MoveType; x: number; y: number }>();

  @ViewChild('moveContainer', { static: true }) moveContainer!: ElementRef<HTMLDivElement>;

  get iconPath(): string {
    return `icons/${this.moveType}.png`;
  }

  onClick(event: MouseEvent): void {
    this.clicked.emit({ moveType: this.moveType, x: event.clientX, y: event.clientY });
  }

  onClickFromKeyboard(): void {
    const rect = this.moveContainer.nativeElement.getBoundingClientRect();
    this.clicked.emit({
      moveType: this.moveType,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  }

  ngOnInitView(): void {
    // Accessibility: prevent scrolling when focused and space is pressed
    this.moveContainer.nativeElement.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
      }
    });
  }
}
