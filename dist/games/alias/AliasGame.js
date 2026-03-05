"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AliasGame = void 0;
const BaseWordGuessingGame_1 = require("./BaseWordGuessingGame");
const entities_1 = require("../../entities");
const interfaces_1 = require("../../interfaces");
class AliasGame extends BaseWordGuessingGame_1.BaseWordGuessingGame {
    constructor() {
        const rules = {
            gameName: "Alias",
            requiredComponents: [new entities_1.Cards("Word cards")],
            minPlayers: 2,
            maxPlayers: 12,
            availableActions: [
                new interfaces_1.PerformTaskAction("explain", "explain word"),
                new interfaces_1.PerformTaskAction("guess", "guess word"),
            ],
        };
        super("Alias", 5, rules, [new entities_1.Cards("Word cards")]);
    }
}
exports.AliasGame = AliasGame;
