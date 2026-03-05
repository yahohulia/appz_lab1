import { Player } from "../../player/Player";
import { GameRules } from "../../rules/GameRules";
import { IGameComponent } from "../../entities/IGameComponent";

export interface IGame {
  readonly rules: GameRules;
  readonly name: string;
  getComponents(): IGameComponent[];
  canStart(players: Player[]): { canStart: boolean; reason?: string };
  makeTurn(player: Player, actionIndex: number): void;
  checkWinner(): Player | null;
  isGameOver(): boolean;
}
