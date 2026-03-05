"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameEventEmitter = void 0;
class GameEventEmitter {
    constructor() {
        this.listeners = {};
    }
    on(event, listener) {
        if (!this.listeners[event])
            this.listeners[event] = [];
        this.listeners[event].push(listener);
        return this;
    }
    off(event, listener) {
        const list = this.listeners[event];
        if (list) {
            const idx = list.indexOf(listener);
            if (idx !== -1)
                list.splice(idx, 1);
        }
        return this;
    }
    emit(event, data) {
        this.listeners[event]?.forEach((l) => l(data));
    }
}
exports.GameEventEmitter = GameEventEmitter;
