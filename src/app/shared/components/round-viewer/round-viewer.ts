import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoundResult } from '../../models/fight';

@Component({
  selector: 'app-round-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './round-viewer.html',
  styleUrls: ['./round-viewer.css'],
})
export class RoundViewer {
  @Input() round!: RoundResult;
  @Input() roundIndex!: number;
}
