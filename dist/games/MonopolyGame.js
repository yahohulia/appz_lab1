"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonopolyGame = void 0;
const BaseBoardGame_1 = require("./BaseBoardGame");
const components_1 = require("../components");
const actions_1 = require("../actions");
const monopolyRules = {
    gameName: "Монополія",
    requiredComponents: [
        new components_1.GameBoard("Поле Монополії"),
        new components_1.Dice("Кубики"),
        new components_1.Piece("Фішка"),
        new components_1.Cards("Картки нерухомості"),
    ],
    minPlayers: 2,
    maxPlayers: 8,
    availableActions: [
        new actions_1.MovePieceAction(),
        new actions_1.BuySellAction("buy"),
        new actions_1.BuySellAction("sell"),
    ],
};
class MonopolyGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        super("Монополія", monopolyRules, [
            new components_1.GameBoard("Поле Монополії"),
            new components_1.Dice("Кубики"),
            new components_1.Piece("Фішка"),
            new components_1.Cards("Картки нерухомості"),
        ]);
    }
    checkWinner() {
        return this._winner;
    }
    isGameOver() {
        return this._winner !== null;
    }
}
exports.MonopolyGame = MonopolyGame;
