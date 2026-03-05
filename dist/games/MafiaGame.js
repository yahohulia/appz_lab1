"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MafiaGame = void 0;
const BaseBoardGame_1 = require("./BaseBoardGame");
const components_1 = require("../components");
const actions_1 = require("../actions");
const mafiaRules = {
    gameName: "Мафія",
    requiredComponents: [new components_1.Cards("Картки ролей")],
    minPlayers: 4,
    maxPlayers: 12,
    availableActions: [
        new actions_1.PerformTaskAction("голосувати", "проголосувати за вигнання"),
        new actions_1.PerformTaskAction("вбити", "мафія обирає жертву"),
        new actions_1.PerformTaskAction("перевірити", "комісар перевіряє гравця"),
    ],
};
class MafiaGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        super("Мафія", mafiaRules, [new components_1.Cards("Картки ролей")]);
    }
    checkWinner() {
        return this._winner;
    }
    isGameOver() {
        return this._winner !== null;
    }
}
exports.MafiaGame = MafiaGame;
