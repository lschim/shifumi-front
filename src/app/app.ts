import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MoveSequenceComponent } from "./shared/components/move-sequence-component/move-sequence-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MoveSequenceComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('shi-fu-mi');
}
