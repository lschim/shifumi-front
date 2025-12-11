import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './player-card.html',
  styleUrls: ['./player-card.css'],
})
export class PlayerCard {
  @Input() player!: { name: string; avatarPath: string };
  @Input() position: 'left' | 'right' = 'left';
  @Input() animateIn = false;
}
