"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseBoardGame = void 0;
class BaseBoardGame {
    constructor(name, rules, components) {
        this.name = name;
        this.rules = rules;
        this.components = components;
        this._players = [];
        this._currentPlayerIndex = 0;
        this._winner = null;
        this._isStarted = false;
    }
    getComponents() {
        return [...this.components];
    }
    setPlayers(players) {
        this._players = [...players];
    }
    canStart(players) {
        if (players.length < this.rules.minPlayers) {
            return {
                canStart: false,
                reason: `Need at least ${this.rules.minPlayers} players`,
            };
        }
        if (players.length > this.rules.maxPlayers) {
            return {
                canStart: false,
                reason: `Maximum ${this.rules.maxPlayers} players`,
            };
        }
        const allKnowRules = players.every((p) => p.knowsRules);
        if (!allKnowRules) {
            return { canStart: false, reason: "Not all players have read the rules" };
        }
        const requiredTypes = this.rules.requiredComponents.map((c) => c.type);
        const componentTypes = this.components.map((c) => c.type);
        for (const reqType of requiredTypes) {
            if (!componentTypes.includes(reqType)) {
                return { canStart: false, reason: `Missing component: ${reqType}` };
            }
        }
        const extraTypes = componentTypes.filter((t) => !requiredTypes.includes(t));
        if (extraTypes.length > 0) {
            return {
                canStart: false,
                reason: `Extra components: ${[...new Set(extraTypes)].join(", ")}`,
            };
        }
        return { canStart: true };
    }
    start(players) {
        const check = this.canStart(players);
        if (!check.canStart)
            throw new Error(check.reason);
        this.setPlayers(players);
        this._isStarted = true;
        this._currentPlayerIndex = 0;
        this.handleTurnChanged(this.getCurrentPlayer());
        this.handleStart(players);
    }
    handleTurnChanged(_player) { }
    handleStart(_players) { }
    declareWinner(player) {
        this._winner = player;
        this.handleWinnerDeclared(player);
    }
    handleWinnerDeclared(_winner) { }
    getCurrentPlayer() {
        if (!this._isStarted || this._players.length === 0)
            return null;
        return this._players[this._currentPlayerIndex];
    }
    getPlayers() {
        return [...this._players];
    }
    makeTurn(player, actionIndex) {
        if (!this._isStarted)
            return;
        const currentPlayer = this.getCurrentPlayer();
        if (currentPlayer !== player)
            return;
        if (actionIndex < 0 || actionIndex >= this.rules.availableActions.length)
            return;
        this.rules.availableActions[actionIndex].execute(player);
        this._currentPlayerIndex =
            (this._currentPlayerIndex + 1) % this._players.length;
        this.handleTurnChanged(this.getCurrentPlayer());
        this.checkWinner();
    }
}
exports.BaseBoardGame = BaseBoardGame;
