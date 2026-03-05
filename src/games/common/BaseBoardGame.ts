import { IGame } from "./IGame";
import { Player } from "../../player/Player";
import { GameRules } from "../../rules/GameRules";
import { IGameComponent } from "../../entities/IGameComponent";

export abstract class BaseBoardGame implements IGame {
  protected _players: Player[] = [];
  protected _currentPlayerIndex: number = 0;
  protected _winner: Player | null = null;
  protected _isStarted: boolean = false;

  constructor(
    public readonly name: string,
    public readonly rules: GameRules,
    protected components: IGameComponent[],
  ) {}

  getComponents(): IGameComponent[] {
    return [...this.components];
  }

  setPlayers(players: Player[]): void {
    this._players = [...players];
  }

  canStart(players: Player[]): { canStart: boolean; reason?: string } {
    if (players.length < this.rules.minPlayers) {
      return {
        canStart: false,
        reason: `Need at least ${this.rules.minPlayers} players`,
      };
    }
    if (players.length > this.rules.maxPlayers) {
      return {
        canStart: false,
        reason: `Maximum ${this.rules.maxPlayers} players`,
      };
    }
    const allKnowRules = players.every((p) => p.knowsRules);
    if (!allKnowRules) {
      return { canStart: false, reason: "Not all players have read the rules" };
    }
    const requiredTypes = this.rules.requiredComponents.map((c) => c.type);
    const componentTypes = this.components.map((c) => c.type);
    for (const reqType of requiredTypes) {
      if (!componentTypes.includes(reqType)) {
        return { canStart: false, reason: `Missing component: ${reqType}` };
      }
    }
    const extraTypes = componentTypes.filter((t) => !requiredTypes.includes(t));
    if (extraTypes.length > 0) {
      return {
        canStart: false,
        reason: `Extra components: ${[...new Set(extraTypes)].join(", ")}`,
      };
    }
    return { canStart: true };
  }

  start(players: Player[]): void {
    const check = this.canStart(players);
    if (!check.canStart) throw new Error(check.reason);
    this.setPlayers(players);
    this._isStarted = true;
    this._currentPlayerIndex = 0;
    this.handleTurnChanged(this.getCurrentPlayer());
    this.handleStart(players);
  }

  protected handleTurnChanged(_player: Player | null): void {}

  protected handleStart(_players: Player[]): void {}

  declareWinner(player: Player): void {
    this._winner = player;
    this.handleWinnerDeclared(player);
  }

  protected handleWinnerDeclared(_winner: Player): void {}

  getCurrentPlayer(): Player | null {
    if (!this._isStarted || this._players.length === 0) return null;
    return this._players[this._currentPlayerIndex];
  }

  getPlayers(): Player[] {
    return [...this._players];
  }

  makeTurn(player: Player, actionIndex: number): void {
    if (!this._isStarted) return;
    const currentPlayer = this.getCurrentPlayer();
    if (currentPlayer !== player) return;
    if (actionIndex < 0 || actionIndex >= this.rules.availableActions.length)
      return;

    this.rules.availableActions[actionIndex].execute(player);
    this._currentPlayerIndex =
      (this._currentPlayerIndex + 1) % this._players.length;
    this.handleTurnChanged(this.getCurrentPlayer());
    this.checkWinner();
  }

  abstract checkWinner(): Player | null;
  abstract isGameOver(): boolean;
}
