import { BaseBoardGame } from "../common/BaseBoardGame";
import { Player } from "../../player/Player";
import { GameRules } from "../../rules/GameRules";
import { IGameComponent } from "../../entities/IGameComponent";
import { GameEventEmitter } from "../../events/GameEventEmitter";

export type WordGuessingEvents = {
  started: { players: Player[] };
  winnerDeclared: { winner: Player; score: number };
  wordGuessed: { guesser: Player; score: number };
  wordMissed: { guesser: Player };
};

export abstract class BaseWordGuessingGame extends BaseBoardGame {
  readonly events = new GameEventEmitter<WordGuessingEvents>();

  protected scores: Map<Player, number> = new Map();
  protected readonly winScore: number;

  constructor(
    name: string,
    winScore: number,
    rules: GameRules,
    components: IGameComponent[],
  ) {
    super(name, rules, components);
    this.winScore = winScore;
  }

  protected override handleStart(players: Player[]): void {
    this.events.emit("started", { players });
  }

  protected override handleWinnerDeclared(winner: Player): void {
    this.events.emit("winnerDeclared", {
      winner,
      score: this.getScore(winner),
    });
  }

  override start(players: Player[]): void {
    super.start(players);
    players.forEach((p) => this.scores.set(p, 0));
  }

  recordGuess(player: Player, guessed: boolean): void {
    if (guessed) {
      const score = (this.scores.get(player) ?? 0) + 1;
      this.scores.set(player, score);
      this.events.emit("wordGuessed", { guesser: player, score });
      const winner = this.checkWinner();
      if (winner) this.declareWinner(winner);
    } else {
      this.events.emit("wordMissed", { guesser: player });
    }
  }

  getScore(player: Player): number {
    return this.scores.get(player) ?? 0;
  }

  override checkWinner(): Player | null {
    for (const p of this._players) {
      if ((this.scores.get(p) ?? 0) >= this.winScore) return p;
    }
    return this._winner;
  }

  override isGameOver(): boolean {
    return this.checkWinner() !== null;
  }
}
