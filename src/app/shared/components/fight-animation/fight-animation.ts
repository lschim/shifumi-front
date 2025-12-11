import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FightResult } from '../../models/fight';
import { PlayerCard } from '../player-card/player-card';
import { FightBanner } from '../fight-banner/fight-banner';
import { RoundViewer } from '../round-viewer/round-viewer';
import { WinnerBanner } from '../winner-banner/winner-banner';

type FightPhase = 'intro' | 'move-in' | 'fight-banner' | 'rounds' | 'winner';

@Component({
  selector: 'app-fight-animation',
  standalone: true,
  imports: [CommonModule, PlayerCard, FightBanner, RoundViewer, WinnerBanner],
  templateUrl: './fight-animation.html',
  styleUrls: ['./fight-animation.css'],
})
export class FightAnimation {
  @Input() fightResult!: FightResult;

  phase = signal<FightPhase>('intro');
  currentRoundIndex = signal(0);

  async launchFight() {
    this.phase.set('move-in');
    await this.wait(1200);

    this.phase.set('fight-banner');
    await this.wait(1000);

    this.phase.set('rounds');

    await this.playRounds();

    this.phase.set('winner');
  }

  async playRounds() {
    const rounds = this.fightResult.roundResults;
    for (let i = 0; i < rounds.length; i++) {
      this.currentRoundIndex.set(i);
      await this.wait(2500);
    }
  }

  wait(ms: number) {
    return new Promise((res) => setTimeout(res, ms));
  }
}
