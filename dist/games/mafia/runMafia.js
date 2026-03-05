"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runMafia = runMafia;
const MafiaGame_1 = require("./MafiaGame");
const Player_1 = require("../../player/Player");
const consoleInput_1 = require("../../utils/consoleInput");
async function runMafia() {
    const game = new MafiaGame_1.MafiaGame();
    console.log("\nMAFIA\n");
    game.events
        .on("started", ({ players }) => console.log(`\nPlayers: ${players.map((p) => p.name).join(", ")}. Roles dealt.`))
        .on("playerEliminated", ({ player, role }) => {
        const roleName = role === "mafia"
            ? "Mafia"
            : role === "commissioner"
                ? "Commissioner"
                : "Civilian";
        console.log(`${player.name} eliminated. Role: ${roleName}`);
    })
        .on("playerChecked", ({ checked, isMafia }) => console.log(`Commissioner: ${checked.name} - ${isMafia ? "Mafia" : "Civilian"}`))
        .on("phaseChanged", ({ phase }) => console.log(`\n*** ${phase === "night" ? "Night" : "Day"} ***`))
        .on("actionFailed", ({ reason }) => console.log(reason))
        .on("winnerDeclared", ({ winner, team }) => console.log(`\nTeam "${team}" wins. Player: ${winner.name}`));
    const numStr = await (0, consoleInput_1.question)("Number of players (4-12, 0 - menu): ");
    if (numStr === "0")
        return;
    const numPlayers = parseInt(numStr, 10);
    if (isNaN(numPlayers) || numPlayers < 4 || numPlayers > 12) {
        console.log("Need 4-12 players.");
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
        const alive = game.getAlivePlayers();
        console.log("\n--- Alive players ---");
        alive.forEach((p, i) => console.log(`  ${i + 1}: ${p.name}`));
        if (game.getPhase() === "night") {
            const vStr = await (0, consoleInput_1.question)("Mafia kills (number, 0 - menu): ");
            if (vStr === "0")
                return;
            const victim = game.getPlayerByIndex(parseInt(vStr, 10) - 1);
            if (victim)
                game.killPlayer(victim);
            const cStr = await (0, consoleInput_1.question)("Commissioner checks (number, 0 - menu): ");
            if (cStr === "0")
                return;
            const toCheck = game.getPlayerByIndex(parseInt(cStr, 10) - 1);
            if (toCheck)
                game.checkPlayer(toCheck);
            game.setPhase("day");
        }
        else {
            const vStr = await (0, consoleInput_1.question)("Vote - who to eliminate (number, 0 - menu): ");
            if (vStr === "0")
                return;
            const voted = game.getPlayerByIndex(parseInt(vStr, 10) - 1);
            if (voted)
                game.killPlayer(voted);
            game.setPhase("night");
        }
    }
}
