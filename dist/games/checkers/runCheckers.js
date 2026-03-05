"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runCheckers = runCheckers;
const CheckersGame_1 = require("./CheckersGame");
const Player_1 = require("../../player/Player");
const consoleInput_1 = require("../../utils/consoleInput");
async function runCheckers() {
    const game = new CheckersGame_1.CheckersGame();
    console.log("\nCHECKERS\n");
    console.log("Game for 2 players. Goal: capture 3 opponent pieces.\n");
    game.events
        .on("started", ({ players }) => console.log(`Game started! ${players.map((p) => p.name).join(" vs ")}\n`))
        .on("pieceMoved", ({ player }) => console.log(`${player.name} moved a piece.`))
        .on("pieceCaptured", ({ player, total }) => console.log(`${player.name} captured a piece. Total captures: ${total}`))
        .on("winnerDeclared", ({ winner }) => console.log(`\nWinner: ${winner.name}.`));
    const players = [new Player_1.Player("Player 1"), new Player_1.Player("Player 2")];
    console.log("\nComponents:", game
        .getComponents()
        .map((c) => c.name)
        .join(", "));
    console.log("Read the rules. Press Enter when ready (0 - menu):");
    const rulesReady = await (0, consoleInput_1.question)("");
    if (rulesReady === "0")
        return;
    players.forEach((p) => p.learnRules());
    const check = game.canStart(players);
    if (!check.canStart) {
        console.log("Cannot start:", check.reason);
        return;
    }
    game.start(players);
    while (!game.isGameOver()) {
        const current = game.getCurrentPlayer();
        console.log(`\nTurn: ${current.name}`);
        console.log(`Captured: ${players.map((p) => `${p.name}=${game.getCaptured(p)}`).join(", ")}`);
        const input = await (0, consoleInput_1.question)("Enter - make move, 0 - exit: ");
        if (input.trim() === "0")
            return;
        game.makeTurn(current, 0);
    }
}
