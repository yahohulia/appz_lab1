"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonopolyGame = void 0;
const BaseBoardGame_1 = require("../common/BaseBoardGame");
const entities_1 = require("../../entities");
const interfaces_1 = require("../../interfaces");
const GameEventEmitter_1 = require("../../events/GameEventEmitter");
class MonopolyGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        const components = [
            new entities_1.GameBoard("Monopoly board"),
            new entities_1.Dice("Dice"),
            new entities_1.Piece("Token"),
            new entities_1.Cards("Property cards"),
        ];
        super("Monopoly", {
            gameName: "Monopoly",
            requiredComponents: components,
            minPlayers: 2,
            maxPlayers: 8,
            availableActions: [
                new interfaces_1.MovePieceAction(),
                new interfaces_1.BuySellAction("buy"),
                new interfaces_1.BuySellAction("sell"),
            ],
        }, components);
        this.events = new GameEventEmitter_1.GameEventEmitter();
        this.positions = new Map();
        this.money = new Map();
        this.properties = new Map();
        this.boardSize = 20;
        this.propertyCost = 100;
        this.winProperties = 3;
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
        players.forEach((p) => {
            this.positions.set(p, 0);
            this.money.set(p, 500);
            this.properties.set(p, 0);
        });
    }
    movePlayer(player) {
        const roll = Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6) + 1;
        const newPos = ((this.positions.get(player) ?? 0) + roll) % this.boardSize;
        this.positions.set(player, newPos);
        const balance = (this.money.get(player) ?? 0) + 20;
        this.money.set(player, balance);
        this.events.emit("playerMoved", {
            player,
            roll,
            position: newPos,
            balance,
        });
    }
    buyProperty(player) {
        const pos = this.positions.get(player) ?? 0;
        if (pos === 0) {
            this.events.emit("actionFailed", {
                player,
                reason: "cannot buy on start",
            });
            return;
        }
        const money = this.money.get(player) ?? 0;
        if (money < this.propertyCost) {
            this.events.emit("actionFailed", {
                player,
                reason: `not enough money (need ${this.propertyCost})`,
            });
            return;
        }
        const balance = money - this.propertyCost;
        const count = (this.properties.get(player) ?? 0) + 1;
        this.money.set(player, balance);
        this.properties.set(player, count);
        this.events.emit("propertyBought", { player, count, balance });
        this.advanceTurn();
        const winner = this.checkWinner();
        if (winner)
            this.declareWinner(winner);
    }
    sellProperty(player) {
        const count = this.properties.get(player) ?? 0;
        if (count === 0) {
            this.events.emit("actionFailed", {
                player,
                reason: "no property to sell",
            });
            return;
        }
        const balance = (this.money.get(player) ?? 0) + this.propertyCost;
        this.properties.set(player, count - 1);
        this.money.set(player, balance);
        this.events.emit("propertySold", { player, count: count - 1, balance });
        this.advanceTurn();
    }
    getPosition(player) {
        return this.positions.get(player) ?? 0;
    }
    getMoney(player) {
        return this.money.get(player) ?? 0;
    }
    getProperties(player) {
        return this.properties.get(player) ?? 0;
    }
    checkWinner() {
        for (const p of this._players) {
            if ((this.properties.get(p) ?? 0) >= this.winProperties)
                return p;
        }
        return this._winner;
    }
    isGameOver() {
        return this.checkWinner() !== null;
    }
    makeTurn(player, actionIndex) {
        if (this.getCurrentPlayer() !== player)
            return;
        switch (actionIndex) {
            case 0:
                this.movePlayer(player);
                this.advanceTurn();
                break;
            case 1:
                this.buyProperty(player);
                break;
            case 2:
                this.sellProperty(player);
                break;
        }
    }
    advanceTurn() {
        this._currentPlayerIndex =
            (this._currentPlayerIndex + 1) % this._players.length;
        this.handleTurnChanged(this.getCurrentPlayer());
    }
}
exports.MonopolyGame = MonopolyGame;
