"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckersGame = void 0;
const BaseBoardGame_1 = require("../common/BaseBoardGame");
const entities_1 = require("../../entities");
const interfaces_1 = require("../../interfaces");
const GameEventEmitter_1 = require("../../events/GameEventEmitter");
class CheckersGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        const components = [new entities_1.GameBoard("Checker board"), new entities_1.Piece("Checker")];
        super("Checkers", {
            gameName: "Checkers",
            requiredComponents: components,
            minPlayers: 2,
            maxPlayers: 2,
            availableActions: [new interfaces_1.MovePieceAction()],
        }, components);
        this.events = new GameEventEmitter_1.GameEventEmitter();
        this.captured = new Map();
        this.winCaptured = 3;
    }
    handleStart(players) {
        this.events.emit("started", { players });
    }
    handleTurnChanged(player) {
        if (player)
            this.events.emit("turnChanged", { player });
    }
    handleWinnerDeclared(winner) {
        this.events.emit("winnerDeclared", { winner });
    }
    start(players) {
        super.start(players);
        players.forEach((p) => this.captured.set(p, 0));
    }
    getCaptured(player) {
        return this.captured.get(player) ?? 0;
    }
    makeTurn(player, actionIndex) {
        if (this.getCurrentPlayer() !== player)
            return;
        super.makeTurn(player, actionIndex);
        this.events.emit("pieceMoved", { player });
        if (Math.random() > 0.6) {
            const total = (this.captured.get(player) ?? 0) + 1;
            this.captured.set(player, total);
            this.events.emit("pieceCaptured", { player, total });
            const winner = this.checkWinner();
            if (winner)
                this.declareWinner(winner);
        }
    }
    checkWinner() {
        for (const p of this._players) {
            if ((this.captured.get(p) ?? 0) >= this.winCaptured)
                return p;
        }
        return this._winner;
    }
    isGameOver() {
        return this.checkWinner() !== null;
    }
}
exports.CheckersGame = CheckersGame;
