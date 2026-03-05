"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseBoardGame = void 0;
/**
 * Базовий абстрактний клас настільної гри.
 * Містить спільну логіку перевірок.
 */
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
                reason: `Потрібно мінімум ${this.rules.minPlayers} гравців`,
            };
        }
        if (players.length > this.rules.maxPlayers) {
            return {
                canStart: false,
                reason: `Максимум ${this.rules.maxPlayers} гравців`,
            };
        }
        const allKnowRules = players.every((p) => p.knowsRules);
        if (!allKnowRules) {
            return {
                canStart: false,
                reason: "Не всі гравці познайомилися з правилами",
            };
        }
        const requiredTypes = this.rules.requiredComponents.map((c) => c.type);
        const componentTypes = this.components.map((c) => c.type);
        for (const reqType of requiredTypes) {
            if (!componentTypes.includes(reqType)) {
                return {
                    canStart: false,
                    reason: `Відсутній необхідний компонент: ${reqType}`,
                };
            }
        }
        const extraTypes = componentTypes.filter((t) => !requiredTypes.includes(t));
        if (extraTypes.length > 0) {
            return {
                canStart: false,
                reason: `Зайві компоненти: ${extraTypes.join(", ")}`,
            };
        }
        return { canStart: true };
    }
    declareWinner(player) {
        this._winner = player;
    }
    start(players) {
        const check = this.canStart(players);
        if (!check.canStart) {
            throw new Error(check.reason);
        }
        this.setPlayers(players);
        this._isStarted = true;
        this._currentPlayerIndex = 0;
    }
    getCurrentPlayer() {
        if (!this._isStarted || this._players.length === 0)
            return null;
        return this._players[this._currentPlayerIndex];
    }
    makeTurn(player, actionIndex) {
        if (!this._isStarted) {
            return "Гра ще не почалася";
        }
        const currentPlayer = this.getCurrentPlayer();
        if (currentPlayer !== player) {
            return `Зараз хід гравця ${currentPlayer?.name}, не ${player.name}`;
        }
        if (actionIndex < 0 || actionIndex >= this.rules.availableActions.length) {
            return "Невірна дія";
        }
        const action = this.rules.availableActions[actionIndex];
        const result = action.execute(player);
        this._currentPlayerIndex = (this._currentPlayerIndex + 1) % this._players.length;
        this.checkWinner();
        return result;
    }
}
exports.BaseBoardGame = BaseBoardGame;
