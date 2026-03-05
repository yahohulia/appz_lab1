"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MafiaGame = void 0;
const BaseBoardGame_1 = require("../common/BaseBoardGame");
const entities_1 = require("../../entities");
const interfaces_1 = require("../../interfaces");
const GameEventEmitter_1 = require("../../events/GameEventEmitter");
class MafiaGame extends BaseBoardGame_1.BaseBoardGame {
    constructor() {
        const components = [new entities_1.Cards("Role cards")];
        super("Mafia", {
            gameName: "Mafia",
            requiredComponents: components,
            minPlayers: 4,
            maxPlayers: 12,
            availableActions: [
                new interfaces_1.PerformTaskAction("vote", "vote to eliminate"),
                new interfaces_1.PerformTaskAction("kill", "mafia picks victim"),
                new interfaces_1.PerformTaskAction("check", "commissioner checks player"),
            ],
        }, components);
        this.events = new GameEventEmitter_1.GameEventEmitter();
        this.roles = new Map();
        this.alive = new Set();
        this.phase = "night";
    }
    handleStart(players) {
        this.events.emit("started", { players });
    }
    handleWinnerDeclared(winner) {
        const role = this.roles.get(winner);
        this.events.emit("winnerDeclared", {
            winner,
            team: role === "mafia" ? "mafia" : "civilians",
        });
    }
    start(players) {
        super.start(players);
        this.alive = new Set(players);
        this.phase = "night";
        const shuffled = [...players].sort(() => Math.random() - 0.5);
        this.roles.set(shuffled[0], "mafia");
        this.roles.set(shuffled[1], "commissioner");
        for (let i = 2; i < shuffled.length; i++) {
            this.roles.set(shuffled[i], "civilian");
        }
    }
    killPlayer(victim) {
        if (!this.alive.has(victim)) {
            this.events.emit("actionFailed", { reason: "Player already eliminated" });
            return;
        }
        this.alive.delete(victim);
        this.events.emit("playerEliminated", {
            player: victim,
            role: this.roles.get(victim) ?? "civilian",
        });
        const winner = this.checkWinner();
        if (winner)
            this.declareWinner(winner);
    }
    checkPlayer(target) {
        const isMafia = this.roles.get(target) === "mafia";
        this.events.emit("playerChecked", { checked: target, isMafia });
    }
    setPhase(phase) {
        this.phase = phase;
        this.events.emit("phaseChanged", { phase });
    }
    getAlivePlayers() {
        return [...this.alive];
    }
    getPlayerByIndex(i) {
        return this.getAlivePlayers()[i] ?? null;
    }
    getPhase() {
        return this.phase;
    }
    getRole(player) {
        return this.roles.get(player) ?? "civilian";
    }
    checkWinner() {
        const alive = this.getAlivePlayers();
        const mafiaCount = alive.filter((p) => this.roles.get(p) === "mafia").length;
        const civCount = alive.filter((p) => this.roles.get(p) !== "mafia").length;
        if (mafiaCount === 0)
            return alive.find((p) => this.roles.get(p) !== "mafia") ?? null;
        if (mafiaCount >= civCount)
            return alive.find((p) => this.roles.get(p) === "mafia") ?? null;
        return null;
    }
    isGameOver() {
        return this.checkWinner() !== null;
    }
}
exports.MafiaGame = MafiaGame;
