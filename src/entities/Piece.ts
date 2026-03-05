import { IGameComponent } from "./IGameComponent";

export class Piece implements IGameComponent {
  readonly name: string;
  readonly type = "piece";

  constructor(name: string = "Piece") {
    this.name = name;
  }
}
