"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
class Player {
    constructor(name) {
        this._knowsRules = false;
        this.name = name;
    }
    get knowsRules() {
        return this._knowsRules;
    }
    learnRules() {
        this._knowsRules = true;
    }
}
exports.Player = Player;
