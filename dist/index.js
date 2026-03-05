"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const consoleInput_1 = require("./utils/consoleInput");
const runMonopoly_1 = require("./games/monopoly/runMonopoly");
const runMafia_1 = require("./games/mafia/runMafia");
const runAlias_1 = require("./games/alias/runAlias");
const runCheckers_1 = require("./games/checkers/runCheckers");
async function main() {
    console.log("\n=== BOARD GAMES ===\n");
    console.log("1 - Monopoly");
    console.log("2 - Mafia");
    console.log("3 - Alias");
    console.log("4 - Checkers (2 players)");
    console.log("0 - Exit\n");
    const choice = await (0, consoleInput_1.question)("Choose game: ");
    switch (choice) {
        case "1":
            await (0, runMonopoly_1.runMonopoly)();
            break;
        case "2":
            await (0, runMafia_1.runMafia)();
            break;
        case "3":
            await (0, runAlias_1.runAlias)();
            break;
        case "4":
            await (0, runCheckers_1.runCheckers)();
            break;
        case "0":
            console.log("Goodbye!");
            (0, consoleInput_1.closeInput)();
            return;
        default:
            console.log("Invalid choice.");
    }
    while (true) {
        const again = (await (0, consoleInput_1.question)("\nPlay again? (y/n): "))
            .trim()
            .toLowerCase();
        if (again === "y" || again === "") {
            await main();
            return;
        }
        if (again === "n") {
            console.log("Goodbye");
            (0, consoleInput_1.closeInput)();
            return;
        }
        console.log("Please enter (y/n).");
    }
}
main();
