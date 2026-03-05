import { BaseBoardGame } from "../common/BaseBoardGame";
import { Player } from "../../player/Player";
import { GameBoard, Piece } from "../../entities";
import { MovePieceAction } from "../../interfaces";
import { GameEventEmitter } from "../../events/GameEventEmitter";

export type CheckersEvents = {
  started: { players: Player[] };
  winnerDeclared: { winner: Player };
  turnChanged: { player: Player };
  pieceMoved: { player: Player };
  pieceCaptured: { player: Player; total: number };
};

export class CheckersGame extends BaseBoardGame {
  readonly events = new GameEventEmitter<CheckersEvents>();

  private captured: Map<Player, number> = new Map();
  private readonly winCaptured = 3;

  constructor() {
    const components = [new GameBoard("Checker board"), new Piece("Checker")];
    super(
      "Checkers",
      {
        gameName: "Checkers",
        requiredComponents: components,
        minPlayers: 2,
        maxPlayers: 2,
        availableActions: [new MovePieceAction()],
      },
      components,
    );
  }

  protected override handleStart(players: Player[]): void {
    this.events.emit("started", { players });
  }

  protected override handleTurnChanged(player: Player | null): void {
    if (player) this.events.emit("turnChanged", { player });
  }

  protected override handleWinnerDeclared(winner: Player): void {
    this.events.emit("winnerDeclared", { winner });
  }

  override start(players: Player[]): void {
    super.start(players);
    players.forEach((p) => this.captured.set(p, 0));
  }

  getCaptured(player: Player): number {
    return this.captured.get(player) ?? 0;
  }

  override makeTurn(player: Player, actionIndex: number): void {
    if (this.getCurrentPlayer() !== player) return;
    super.makeTurn(player, actionIndex);
    this.events.emit("pieceMoved", { player });

    if (Math.random() > 0.6) {
      const total = (this.captured.get(player) ?? 0) + 1;
      this.captured.set(player, total);
      this.events.emit("pieceCaptured", { player, total });
      const winner = this.checkWinner();
      if (winner) this.declareWinner(winner);
    }
  }

  override checkWinner(): Player | null {
    for (const p of this._players) {
      if ((this.captured.get(p) ?? 0) >= this.winCaptured) return p;
    }
    return this._winner;
  }

  override isGameOver(): boolean {
    return this.checkWinner() !== null;
  }
}
