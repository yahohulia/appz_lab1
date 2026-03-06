import { AliasGame } from "./AliasGame";
import { Player } from "../../player/Player";
import { question } from "../../utils/consoleInput";

export async function runAlias(): Promise<void> {
  const game = new AliasGame();

  console.log("\nALIAS\n");
  console.log(
    "Rules: one explains words, the other guesses. First to 5 points wins.\n",
  );

  game.events
    .on("started", ({ players }) =>
      console.log(
        `Players: ${players.map((p) => p.name).join(", ")}. Game started!\n`,
      ),
    )
    .on("wordGuessed", ({ guesser, score }) =>
      console.log(`Correct. ${guesser.name}: ${score} points`),
    )
    .on("wordMissed", ({ guesser }) =>
      console.log(`Wrong. ${guesser.name}: ${game.getScore(guesser)} points`),
    )
    .on("winnerDeclared", ({ winner, score }) =>
      console.log(`\nWinner: ${winner.name} with ${score} points.`),
    );

  const numStr = await question("Number of players (2-12, 0 - menu): ");

  if (numStr === "0") return;

  const numPlayers = parseInt(numStr, 10);

  if (isNaN(numPlayers) || numPlayers < 2 || numPlayers > 12) {
    console.log("Need 2-12 players.");
    return;
  }

  const players = Array.from(
    { length: numPlayers },
    (_, i) => new Player(`Player ${i + 1}`),
  );

  console.log(
    "\nComponents:",
    game
      .getComponents()
      .map((c) => c.name)
      .join(", "),
  );

  console.log("Read the rules. Press Enter when ready (0 - menu):");

  const rulesReady = await question("");

  if (rulesReady === "0") return;
  
  players.forEach((p) => p.learnRules());

  const check = game.canStart(players);
  if (!check.canStart) {
    console.log("Cannot start:", check.reason);
    return;
  }

  game.start(players);

  let round = 0;
  while (!game.isGameOver()) {
    round++;
    const explainer = players[(round - 1) % numPlayers];
    const guesser = players[round % numPlayers];

    console.log(
      `Round ${round}: ${explainer.name} explains, ${guesser.name} guesses`,
    );
    console.log("Take a card. Press Enter when done (0 - menu):");

    const ready = await question("");
    if (ready.trim() === "0") return;

    while (true) {
      const ans = (await question("Guessed? (y/n): ")).trim().toLowerCase();
      if (ans === "y") {
        game.recordGuess(guesser, true);
        break;
      }
      if (ans === "n") {
        game.recordGuess(guesser, false);
        break;
      }
      console.log("Enter 'y' or 'n'.");
    }
  }
}
