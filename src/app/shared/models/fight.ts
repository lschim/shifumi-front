import { MOVES, MoveType } from './move';
import { Player } from './player';

export const ROUNDS_TO_WIN = 3;
export const MOVES_PER_PLAYER = 10;
const MAX_ROUNDS = 100;

export interface Score {
  player1: number;
  player2: number;
}

export interface RoundResult {
  winner: 'player1' | 'player2' | 'draw';
  player1Move: MoveType;
  player2Move: MoveType;
  scoreAfterRound: Score;
}

export interface FightResult {
  player1: Player;
  player2: Player;
  winner: 'player1' | 'player2';
  player1Moves: MoveType[];
  player2Moves: MoveType[];
  roundResults: RoundResult[];
  finalScore: Score;
}

export function resolveFight(player1: Player, player2: Player): FightResult {
  const roundResults: RoundResult[] = [];
  let currentRound = 0;
  const currentScore: Score = { player1: 0, player2: 0 };

  while (
    currentScore.player1 < ROUNDS_TO_WIN &&
    currentScore.player2 < ROUNDS_TO_WIN &&
    currentRound < MAX_ROUNDS
  ) {
    //Go random if overflow of player moves
    const move1 = player1.moves[currentRound] ?? randomMove();
    const move2 = player2.moves[currentRound] ?? randomMove();
    const roundResult = resolveRound(move1, move2, currentScore);
    if (roundResult.winner === 'player1') {
      currentScore.player1++;
    } else if (roundResult.winner === 'player2') {
      currentScore.player2++;
    }
    roundResults.push(roundResult);
    currentRound++;
  }

  return {
    player1: player1,
    player2: player2,
    player1Moves: player1.moves,
    player2Moves: player2.moves,
    roundResults,
    finalScore: { player1: currentScore.player1, player2: currentScore.player2 },
    winner: currentScore.player1 > currentScore.player2 ? 'player1' : 'player2',
  };
}

function increaseScore(currentScore: Score, winner: 'player1' | 'player2' | 'draw'): Score {
  if (winner === 'player1') {
    return { player1: currentScore.player1 + 1, player2: currentScore.player2 };
  } else if (winner === 'player2') {
    return { player1: currentScore.player1, player2: currentScore.player2 + 1 };
  } else {
    return currentScore;
  }
}

export function resolveRound(move1: MoveType, move2: MoveType, currentScore: Score): RoundResult {
  if (move1 === move2) {
    return {
      player1Move: move1,
      player2Move: move2,
      winner: 'draw',
      scoreAfterRound: currentScore,
    };
  }

  const winner =
    (move1 === 'rock' && move2 === 'scissors') ||
    (move1 === 'paper' && move2 === 'rock') ||
    (move1 === 'scissors' && move2 === 'paper')
      ? 'player1'
      : 'player2';

  return {
    player1Move: move1,
    player2Move: move2,
    winner: winner,
    scoreAfterRound: increaseScore(currentScore, winner),
  };
}

const randomMove = (): MoveType => MOVES[Math.floor(Math.random() * MOVES.length)];
