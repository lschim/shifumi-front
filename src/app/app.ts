import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MoveSequenceComponent } from './shared/components/move-sequence/move-sequence.component';
import { MoveType } from './shared/models/move.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MoveSequenceComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('shi-fu-mi');
  moves: MoveType[] = ['rock', 'rock', 'paper', 'scissors'];
}
