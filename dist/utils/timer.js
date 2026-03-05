"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeout = timeout;
function timeout(ms) {
    return new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
}
