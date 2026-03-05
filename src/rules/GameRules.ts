import { IGameComponent } from "../entities/IGameComponent";
import { IGameAction } from "../interfaces/IGameAction";

export interface GameRules {
  readonly gameName: string;
  readonly requiredComponents: IGameComponent[];
  readonly minPlayers: number;
  readonly maxPlayers: number;
  readonly availableActions: IGameAction[];
}
