"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseWordGuessingGame = void 0;
const BaseBoardGame_1 = require("../common/BaseBoardGame");
const GameEventEmitter_1 = require("../../events/GameEventEmitter");
class BaseWordGuessingGame extends BaseBoardGame_1.BaseBoardGame {
    constructor(name, winScore, rules, components) {
        super(name, rules, components);
        this.events = new GameEventEmitter_1.GameEventEmitter();
        this.scores = new Map();
        this.winScore = winScore;
    }
    handleStart(players) {
        this.events.emit("started", { players });
    }
    handleWinnerDeclared(winner) {
        this.events.emit("winnerDeclared", {
            winner,
            score: this.getScore(winner),
        });
    }
    start(players) {
        super.start(players);
        players.forEach((p) => this.scores.set(p, 0));
    }
    recordGuess(player, guessed) {
        if (guessed) {
            const score = (this.scores.get(player) ?? 0) + 1;
            this.scores.set(player, score);
            this.events.emit("wordGuessed", { guesser: player, score });
            const winner = this.checkWinner();
            if (winner)
                this.declareWinner(winner);
        }
        else {
            this.events.emit("wordMissed", { guesser: player });
        }
    }
    getScore(player) {
        return this.scores.get(player) ?? 0;
    }
    checkWinner() {
        for (const p of this._players) {
            if ((this.scores.get(p) ?? 0) >= this.winScore)
                return p;
        }
        return this._winner;
    }
    isGameOver() {
        return this.checkWinner() !== null;
    }
}
exports.BaseWordGuessingGame = BaseWordGuessingGame;
