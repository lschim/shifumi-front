import { MOVES, MoveType } from './move';
import { Player } from './player';

export const ROUNDS_TO_WIN = 3;
export const MOVES_PER_PLAYER = 10;
const MAX_ROUNDS = 100;

export interface RoundResult {
  winner: 'player1' | 'player2' | 'draw';
  player1Move: MoveType;
  player2Move: MoveType;
}

export interface FightResult {
  player1: Player;
  player2: Player;
  winner: 'player1' | 'player2';
  player1Moves: MoveType[];
  player2Moves: MoveType[];
  roundResults: RoundResult[];
  score: {
    player1: number;
    player2: number;
  };
}

export function resolveFight(player1: Player, player2: Player): FightResult {
  let player1Score = 0;
  let player2Score = 0;
  const roundResults: RoundResult[] = [];
  let currentRound = 0;

  while (
    player1Score < ROUNDS_TO_WIN &&
    player2Score < ROUNDS_TO_WIN &&
    currentRound < MAX_ROUNDS
  ) {
    //Go random if overflow of player moves
    const move1 = player1.moves[currentRound] ?? randomMove();
    const move2 = player2.moves[currentRound] ?? randomMove();
    const roundResult = resolveRound(move1, move2);
    if (roundResult.winner === 'player1') {
      player1Score++;
    } else if (roundResult.winner === 'player2') {
      player2Score++;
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
    score: { player1: player1Score, player2: player2Score },
    winner: player1Score > player2Score ? 'player1' : 'player2',
  };
}

export function resolveRound(move1: MoveType, move2: MoveType): RoundResult {
  if (move1 === move2) {
    return { player1Move: move1, player2Move: move2, winner: 'draw' };
  }

  const player1Wins =
    (move1 === 'rock' && move2 === 'scissors') ||
    (move1 === 'paper' && move2 === 'rock') ||
    (move1 === 'scissors' && move2 === 'paper');

  return {
    player1Move: move1,
    player2Move: move2,
    winner: player1Wins ? 'player1' : 'player2',
  };
}

const randomMove = (): MoveType => MOVES[Math.floor(Math.random() * MOVES.length)];
