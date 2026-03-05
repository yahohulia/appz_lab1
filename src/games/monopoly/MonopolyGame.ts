import { BaseBoardGame } from "../common/BaseBoardGame";
import { Player } from "../../player/Player";
import { GameBoard, Dice, Piece, Cards } from "../../entities";
import { MovePieceAction, BuySellAction } from "../../interfaces";
import { GameEventEmitter } from "../../events/GameEventEmitter";

export type MonopolyEvents = {
  started: { players: Player[] };
  winnerDeclared: { winner: Player };
  turnChanged: { player: Player };
  playerMoved: {
    player: Player;
    roll: number;
    position: number;
    balance: number;
  };
  propertyBought: { player: Player; count: number; balance: number };
  propertySold: { player: Player; count: number; balance: number };
  actionFailed: { player: Player; reason: string };
};

export class MonopolyGame extends BaseBoardGame {
  readonly events = new GameEventEmitter<MonopolyEvents>();

  private positions: Map<Player, number> = new Map();
  private money: Map<Player, number> = new Map();
  private properties: Map<Player, number> = new Map();

  private readonly boardSize = 20;
  private readonly propertyCost = 100;
  private readonly winProperties = 3;

  constructor() {
    const components = [
      new GameBoard("Monopoly board"),
      new Dice("Dice"),
      new Piece("Token"),
      new Cards("Property cards"),
    ];
    super(
      "Monopoly",
      {
        gameName: "Monopoly",
        requiredComponents: components,
        minPlayers: 2,
        maxPlayers: 8,
        availableActions: [
          new MovePieceAction(),
          new BuySellAction("buy"),
          new BuySellAction("sell"),
        ],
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
    players.forEach((p) => {
      this.positions.set(p, 0);
      this.money.set(p, 500);
      this.properties.set(p, 0);
    });
  }

  movePlayer(player: Player): void {
    const roll =
      Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6) + 1;
    const newPos = ((this.positions.get(player) ?? 0) + roll) % this.boardSize;
    this.positions.set(player, newPos);
    const balance = (this.money.get(player) ?? 0) + 20;
    this.money.set(player, balance);
    this.events.emit("playerMoved", {
      player,
      roll,
      position: newPos,
      balance,
    });
  }

  buyProperty(player: Player): void {
    const pos = this.positions.get(player) ?? 0;
    if (pos === 0) {
      this.events.emit("actionFailed", {
        player,
        reason: "cannot buy on start",
      });
      return;
    }
    const money = this.money.get(player) ?? 0;
    if (money < this.propertyCost) {
      this.events.emit("actionFailed", {
        player,
        reason: `not enough money (need ${this.propertyCost})`,
      });
      return;
    }
    const balance = money - this.propertyCost;
    const count = (this.properties.get(player) ?? 0) + 1;
    this.money.set(player, balance);
    this.properties.set(player, count);
    this.events.emit("propertyBought", { player, count, balance });
    this.advanceTurn();
    const winner = this.checkWinner();
    if (winner) this.declareWinner(winner);
  }

  sellProperty(player: Player): void {
    const count = this.properties.get(player) ?? 0;
    if (count === 0) {
      this.events.emit("actionFailed", {
        player,
        reason: "no property to sell",
      });
      return;
    }
    const balance = (this.money.get(player) ?? 0) + this.propertyCost;
    this.properties.set(player, count - 1);
    this.money.set(player, balance);
    this.events.emit("propertySold", { player, count: count - 1, balance });
    this.advanceTurn();
  }

  getPosition(player: Player): number {
    return this.positions.get(player) ?? 0;
  }
  getMoney(player: Player): number {
    return this.money.get(player) ?? 0;
  }
  getProperties(player: Player): number {
    return this.properties.get(player) ?? 0;
  }

  override checkWinner(): Player | null {
    for (const p of this._players) {
      if ((this.properties.get(p) ?? 0) >= this.winProperties) return p;
    }
    return this._winner;
  }

  override isGameOver(): boolean {
    return this.checkWinner() !== null;
  }

  override makeTurn(player: Player, actionIndex: number): void {
    if (this.getCurrentPlayer() !== player) return;
    switch (actionIndex) {
      case 0:
        this.movePlayer(player);
        this.advanceTurn();
        break;
      case 1:
        this.buyProperty(player);
        break;
      case 2:
        this.sellProperty(player);
        break;
    }
  }

  protected advanceTurn(): void {
    this._currentPlayerIndex =
      (this._currentPlayerIndex + 1) % this._players.length;
    this.handleTurnChanged(this.getCurrentPlayer());
  }
}
