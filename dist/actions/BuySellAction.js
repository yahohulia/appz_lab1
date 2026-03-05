"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuySellAction = void 0;
class BuySellAction {
    constructor(action) {
        this.action = action;
        this.name = "купити/продати";
    }
    execute(player) {
        const verb = this.action === "buy" ? "купив" : "продав";
        return `${player.name} ${verb} нерухомість`;
    }
}
exports.BuySellAction = BuySellAction;
