import { IGameAction } from "./IGameAction";
import { Player } from "../player/Player";

export class PerformTaskAction implements IGameAction {
  readonly name: string;
  constructor(
    name: string,
    readonly description: string,
  ) {
    this.name = name;
  }
  execute(_player: Player): void {}
}
