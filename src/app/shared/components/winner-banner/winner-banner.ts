import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-winner-banner',
  standalone: true,
  templateUrl: './winner-banner.html',
  styleUrls: ['./winner-banner.css'],
})
export class WinnerBanner {
  @Input() winner!: string;
}
