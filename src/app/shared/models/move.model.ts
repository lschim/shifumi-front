export const MOVES = ['rock', 'paper', 'scissors'] as const;
export type MoveType = (typeof MOVES)[number];
