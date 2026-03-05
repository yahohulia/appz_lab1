"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckersGame = void 0;
const BaseBoardGame_1 = require("./BaseBoardGame");
const components_1 = require("../components");
const actions_1 = require("../actions");
/**
 * Шашки - гра тільки для 2 гравців.
 * Демонструє можливість додавання ігор з обмеженням по гравцях.
 */
const checkersRules = {
    gameName: "Шашки",
    requiredComponents: [
        new components_1.GameBoard("Шахова дошка"),
        new components_1.Piece("Шашка"),
    ],
    minPlayers: 2,
    maxPlayers: 2,
    availableActions: [new actions_1.MovePieceAction()],
};
class CheckersGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        super("Шашки", checkersRules, [new components_1.GameBoard("Шахова дошка"), new components_1.Piece("Шашка")]);
    }
    checkWinner() {
        return this._winner;
    }
    isGameOver() {
        return this._winner !== null;
    }
}
exports.CheckersGame = CheckersGame;
