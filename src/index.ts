import { question, closeInput } from "./utils/consoleInput";
import { runMonopoly } from "./games/monopoly/runMonopoly";
import { runMafia } from "./games/mafia/runMafia";
import { runAlias } from "./games/alias/runAlias";
import { runCheckers } from "./games/checkers/runCheckers";

async function main(): Promise<void> {
  console.log("\n=== BOARD GAMES ===\n");
  console.log("1 - Monopoly");
  console.log("2 - Mafia");
  console.log("3 - Alias");
  console.log("4 - Checkers (2 players)");
  console.log("0 - Exit\n");

  const choice = await question("Choose game: ");

  switch (choice) {
    case "1":
      await runMonopoly();
      break;
    case "2":
      await runMafia();
      break;
    case "3":
      await runAlias();
      break;
    case "4":
      await runCheckers();
      break;
    case "0":
      console.log("Goodbye!");
      closeInput();
      return;
    default:
      console.log("Invalid choice.");
  }

  while (true) {
    const again = (await question("\nPlay again? (y/n): "))
      .trim()
      .toLowerCase();
    if (again === "y" || again === "") {
      await main();
      return;
    }
    if (again === "n") {
      console.log("Goodbye");
      closeInput();
      return;
    }
    console.log("Please enter (y/n).");
  }
}

main();
