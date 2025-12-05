import { MoveType } from './move.model';

export class Player {
  private _name: string;
  private _avatarPath: string;
  private _moves: MoveType[];

  constructor(name: string, avatarPath: string, moves: MoveType[]) {
    this._name = name;
    this._avatarPath = avatarPath;
    this._moves = moves;
  }

  get name(): string {
    return this._name;
  }

  get avatarPath(): string {
    return this._avatarPath;
  }

  get moves(): MoveType[] {
    return this._moves;
  }
}
