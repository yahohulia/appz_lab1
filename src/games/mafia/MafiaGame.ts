import { BaseBoardGame } from "../common/BaseBoardGame";
import { Player } from "../../player/Player";
import { Cards } from "../../entities";
import { PerformTaskAction } from "../../interfaces";
import { GameEventEmitter } from "../../events/GameEventEmitter";

type Role = "mafia" | "civilian" | "commissioner";

export type MafiaEvents = {
  started: { players: Player[] };
  winnerDeclared: { winner: Player; team: "mafia" | "civilians" };
  playerEliminated: { player: Player; role: Role };
  playerChecked: { checked: Player; isMafia: boolean };
  phaseChanged: { phase: "night" | "day" };
  actionFailed: { reason: string };
};

export class MafiaGame extends BaseBoardGame {
  readonly events = new GameEventEmitter<MafiaEvents>();

  private roles: Map<Player, Role> = new Map();
  private alive: Set<Player> = new Set();
  private phase: "night" | "day" = "night";

  constructor() {
    const components = [new Cards("Role cards")];
    super(
      "Mafia",
      {
        gameName: "Mafia",
        requiredComponents: components,
        minPlayers: 4,
        maxPlayers: 12,
        availableActions: [
          new PerformTaskAction("vote", "vote to eliminate"),
          new PerformTaskAction("kill", "mafia picks victim"),
          new PerformTaskAction("check", "commissioner checks player"),
        ],
      },
      components,
    );
  }

  protected override handleStart(players: Player[]): void {
    this.events.emit("started", { players });
  }

  protected override handleWinnerDeclared(winner: Player): void {
    const role = this.roles.get(winner);
    this.events.emit("winnerDeclared", {
      winner,
      team: role === "mafia" ? "mafia" : "civilians",
    });
  }

  override start(players: Player[]): void {
    super.start(players);
    this.alive = new Set(players);
    this.phase = "night";
    const shuffled = [...players].sort(() => Math.random() - 0.5);
    this.roles.set(shuffled[0], "mafia");
    this.roles.set(shuffled[1], "commissioner");
    for (let i = 2; i < shuffled.length; i++) {
      this.roles.set(shuffled[i], "civilian");
    }
  }

  killPlayer(victim: Player): void {
    if (!this.alive.has(victim)) {
      this.events.emit("actionFailed", { reason: "Player already eliminated" });
      return;
    }
    this.alive.delete(victim);
    this.events.emit("playerEliminated", {
      player: victim,
      role: this.roles.get(victim) ?? "civilian",
    });
    const winner = this.checkWinner();
    if (winner) this.declareWinner(winner);
  }

  checkPlayer(target: Player): void {
    const isMafia = this.roles.get(target) === "mafia";
    this.events.emit("playerChecked", { checked: target, isMafia });
  }

  setPhase(phase: "night" | "day"): void {
    this.phase = phase;
    this.events.emit("phaseChanged", { phase });
  }

  getAlivePlayers(): Player[] {
    return [...this.alive];
  }
  getPlayerByIndex(i: number): Player | null {
    return this.getAlivePlayers()[i] ?? null;
  }
  getPhase(): "night" | "day" {
    return this.phase;
  }
  getRole(player: Player): Role {
    return this.roles.get(player) ?? "civilian";
  }

  override checkWinner(): Player | null {
    const alive = this.getAlivePlayers();
    const mafiaCount = alive.filter(
      (p) => this.roles.get(p) === "mafia",
    ).length;
    const civCount = alive.filter((p) => this.roles.get(p) !== "mafia").length;
    if (mafiaCount === 0)
      return alive.find((p) => this.roles.get(p) !== "mafia") ?? null;
    if (mafiaCount >= civCount)
      return alive.find((p) => this.roles.get(p) === "mafia") ?? null;
    return null;
  }

  override isGameOver(): boolean {
    return this.checkWinner() !== null;
  }
}
