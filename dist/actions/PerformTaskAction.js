"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PerformTaskAction = void 0;
class PerformTaskAction {
    constructor(name, description) {
        this.description = description;
        this.name = name;
    }
    execute(player) {
        return `${player.name} виконав дію: ${this.description}`;
    }
}
exports.PerformTaskAction = PerformTaskAction;
