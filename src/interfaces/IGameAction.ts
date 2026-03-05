import { Player } from "../player/Player";

export interface IGameAction {
  readonly name: string;
  execute(player: Player): void;
}
