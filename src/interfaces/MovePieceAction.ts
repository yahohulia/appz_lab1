import { IGameAction } from "./IGameAction";
import { Player } from "../player/Player";

export class MovePieceAction implements IGameAction {
  readonly name = "move piece";
  execute(_player: Player): void {}
}
