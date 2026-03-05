"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AliasGame = void 0;
const BaseBoardGame_1 = require("./BaseBoardGame");
const components_1 = require("../components");
const actions_1 = require("../actions");
const aliasRules = {
    gameName: "Alias",
    requiredComponents: [new components_1.Cards("Картки зі словами")],
    minPlayers: 2,
    maxPlayers: 12,
    availableActions: [
        new actions_1.PerformTaskAction("пояснити слово", "пояснити слово команди"),
        new actions_1.PerformTaskAction("відгадати", "відгадати слово"),
    ],
};
class AliasGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        super("Alias", aliasRules, [new components_1.Cards("Картки зі словами")]);
    }
    checkWinner() {
        return this._winner;
    }
    isGameOver() {
        return this._winner !== null;
    }
}
exports.AliasGame = AliasGame;
