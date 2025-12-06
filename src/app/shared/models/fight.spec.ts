import { resolveFight, resolveRound } from './fight';
import { Player } from './player';

describe('Fight engine', () => {
  describe('Single round resolution', () => {
    it('rock beats scissors', () => {
      expect(resolveRound('rock', 'scissors').winner).toBe('player1');
    });

    it('paper beats rock', () => {
      expect(resolveRound('paper', 'rock').winner).toBe('player1');
    });

    it('scissors beats paper', () => {
      expect(resolveRound('scissors', 'paper').winner).toBe('player1');
    });

    it('same moves is draw', () => {
      expect(resolveRound('rock', 'rock').winner).toBe('draw');
      expect(resolveRound('paper', 'paper').winner).toBe('draw');
    });
  });

  describe('Full fight resolution', () => {
    it('should resolve a full fight correctly (no random move)', () => {
      const player1 = new Player('Player 1', '', [
        'rock',
        'paper',
        'scissors',
        'rock',
        'rock',
        'paper',
        'rock',
        'rock',
      ]);

      const player2 = new Player('Player 2', '', [
        'scissors',
        'rock',
        'scissors',
        'paper',
        'paper',
        'rock',
      ]);

      const fightResult = resolveFight(player1, player2);
      expect(fightResult.winner).toBe('player1');
      expect(fightResult.score.player1).toBe(3);
      expect(fightResult.score.player2).toBe(2);
      expect(fightResult.roundResults.length).toBe(6);
    });

    it('should resolve a full fight correctly (with random move)', () => {
      const player1 = new Player('Player 1', '', ['rock']);

      const player2 = new Player('Player 2', '', ['scissors']);

      const fightResult = resolveFight(player1, player2);
      expect(fightResult.winner).toBeTruthy();
      expect(fightResult.score.player1 === 3 || fightResult.score.player2 === 3).toBe(true);
    });
  });
});
