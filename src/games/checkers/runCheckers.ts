import { CheckersGame } from "./CheckersGame";
import { Player } from "../../player/Player";
import { question } from "../../utils/consoleInput";

export async function runCheckers(): Promise<void> {
  const game = new CheckersGame();
  console.log("\nCHECKERS\n");
  console.log("Game for 2 players. Goal: capture 3 opponent pieces.\n");

  game.events
    .on("started", ({ players }) =>
      console.log(`Game started! ${players.map((p) => p.name).join(" vs ")}\n`),
    )
    .on("pieceMoved", ({ player }) =>
      console.log(`${player.name} moved a piece.`),
    )
    .on("pieceCaptured", ({ player, total }) =>
      console.log(`${player.name} captured a piece. Total captures: ${total}`),
    )
    .on("winnerDeclared", ({ winner }) =>
      console.log(`\nWinner: ${winner.name}.`),
    );

  const players = [new Player("Player 1"), new Player("Player 2")];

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

  while (!game.isGameOver()) {
    const current = game.getCurrentPlayer()!;
    console.log(`\nTurn: ${current.name}`);
    console.log(
      `Captured: ${players.map((p) => `${p.name}=${game.getCaptured(p)}`).join(", ")}`,
    );

    const input = await question("Enter - make move, 0 - exit: ");
    if (input.trim() === "0") return;

    game.makeTurn(current, 0);
  }
}
