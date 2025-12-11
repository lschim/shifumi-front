import { resolveFight, resolveRound } from './fight';
import { Player } from './player';

describe('Fight engine', () => {
  describe('Single round resolution', () => {
    it('rock beats scissors', () => {
      expect(resolveRound('rock', 'scissors', { player1: 0, player2: 0 })).toEqual({
        winner: 'player1',
        player1Move: 'rock',
        player2Move: 'scissors',
        scoreAfterRound: { player1: 1, player2: 0 },
      });
    });

    it('paper beats rock', () => {
      expect(resolveRound('paper', 'rock', { player1: 0, player2: 0 })).toEqual({
        winner: 'player1',
        player1Move: 'paper',
        player2Move: 'rock',
        scoreAfterRound: { player1: 1, player2: 0 },
      });
    });

    it('scissors beats paper', () => {
      expect(resolveRound('scissors', 'paper', { player1: 0, player2: 0 })).toEqual({
        winner: 'player1',
        player1Move: 'scissors',
        player2Move: 'paper',
        scoreAfterRound: { player1: 1, player2: 0 },
      });
    });

    it('same moves is draw', () => {
      expect(resolveRound('rock', 'rock', { player1: 0, player2: 0 })).toEqual({
        winner: 'draw',
        player1Move: 'rock',
        player2Move: 'rock',
        scoreAfterRound: { player1: 0, player2: 0 },
      });
      expect(resolveRound('paper', 'paper', { player1: 0, player2: 0 })).toEqual({
        winner: 'draw',
        player1Move: 'paper',
        player2Move: 'paper',
        scoreAfterRound: { player1: 0, player2: 0 },
      });
      expect(resolveRound('scissors', 'scissors', { player1: 0, player2: 0 })).toEqual({
        winner: 'draw',
        player1Move: 'scissors',
        player2Move: 'scissors',
        scoreAfterRound: { player1: 0, player2: 0 },
      });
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
      expect(fightResult.finalScore.player1).toBe(3);
      expect(fightResult.finalScore.player2).toBe(2);
      expect(fightResult.roundResults.length).toBe(6);
    });

    it('should resolve a full fight correctly (with random move)', () => {
      const player1 = new Player('Player 1', '', ['rock']);

      const player2 = new Player('Player 2', '', ['scissors']);

      const fightResult = resolveFight(player1, player2);
      expect(fightResult.winner).toBeTruthy();
      expect(fightResult.finalScore.player1 === 3 || fightResult.finalScore.player2 === 3).toBe(
        true,
      );
    });
  });
});
