import { BaseWordGuessingGame } from "./BaseWordGuessingGame";
import { Cards } from "../../entities";
import { PerformTaskAction } from "../../interfaces";

export class AliasGame extends BaseWordGuessingGame {
  constructor() {
    const rules = {
      gameName: "Alias",
      requiredComponents: [new Cards("Word cards")],
      minPlayers: 2,
      maxPlayers: 12,
      availableActions: [
        new PerformTaskAction("explain", "explain word"),
        new PerformTaskAction("guess", "guess word"),
      ],
    };
    super("Alias", 5, rules, [new Cards("Word cards")]);
  }
}
