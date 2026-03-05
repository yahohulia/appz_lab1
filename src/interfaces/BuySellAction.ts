import { IGameAction } from "./IGameAction";
import { Player } from "../player/Player";

export class BuySellAction implements IGameAction {
  readonly name = "buy/sell";
  constructor(private action: "buy" | "sell") {}
  execute(_player: Player): void {}
}
