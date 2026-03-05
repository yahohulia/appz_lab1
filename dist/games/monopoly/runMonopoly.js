"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runMonopoly = runMonopoly;
const MonopolyGame_1 = require("./MonopolyGame");
const Player_1 = require("../../player/Player");
const consoleInput_1 = require("../../utils/consoleInput");
async function runMonopoly() {
    const game = new MonopolyGame_1.MonopolyGame();
    console.log("\n=== MONOPOLY ===\n");
    game.events
        .on("started", ({ players }) => console.log(`\nGame started! Players: ${players.map((p) => p.name).join(", ")}. Goal: buy 3 properties.\n`))
        .on("playerMoved", ({ player, roll, position, balance }) => console.log(`${player.name} rolled ${roll} -> cell ${position}, balance: ${balance}`))
        .on("propertyBought", ({ player, count, balance }) => console.log(`${player.name} bought property. Total: ${count} (balance: ${balance})`))
        .on("propertySold", ({ player, count, balance }) => console.log(`${player.name} sold property. Left: ${count} (balance: ${balance})`))
        .on("actionFailed", ({ player, reason }) => console.log(`${player.name}: ${reason}`))
        .on("winnerDeclared", ({ winner }) => console.log(`\nWinner: ${winner.name}!`));
    const numStr = await (0, consoleInput_1.question)("Number of players (2-8, 0 - menu): ");
    if (numStr === "0")
        return;
    const numPlayers = parseInt(numStr, 10);
    if (isNaN(numPlayers) || numPlayers < 2 || numPlayers > 8) {
        console.log("Need 2-8 players.");
        return;
    }
    const players = Array.from({ length: numPlayers }, (_, i) => new Player_1.Player(`Player ${i + 1}`));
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
        console.log(`\n--- Turn: ${current.name} ---`);
        console.log(`Position: ${game.getPosition(current)}, money: ${game.getMoney(current)}, properties: ${game.getProperties(current)}`);
        console.log("1 - roll dice  2 - buy  3 - sell  0 - exit");
        const input = await (0, consoleInput_1.question)("Your choice: ");
        if (input === "0")
            return;
        const action = parseInt(input, 10) - 1;
        if (isNaN(action) || action < 0 || action > 2) {
            console.log("Invalid choice.");
            continue;
        }
        game.makeTurn(current, action);
    }
}
