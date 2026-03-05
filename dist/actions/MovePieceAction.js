"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovePieceAction = void 0;
class MovePieceAction {
    constructor() {
        this.name = "посунути фішку";
    }
    execute(player) {
        return `${player.name} посунув фішку`;
    }
}
exports.MovePieceAction = MovePieceAction;
