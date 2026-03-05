import { IGameComponent } from "./IGameComponent";

export class GameBoard implements IGameComponent {
  readonly name: string;
  readonly type = "board";

  constructor(name: string = "Game board") {
    this.name = name;
  }
}
