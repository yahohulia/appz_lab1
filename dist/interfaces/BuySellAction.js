"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuySellAction = void 0;
class BuySellAction {
    constructor(action) {
        this.action = action;
        this.name = "buy/sell";
    }
    execute(_player) { }
}
exports.BuySellAction = BuySellAction;
