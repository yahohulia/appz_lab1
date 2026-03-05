import { IGameComponent } from "./IGameComponent";

export class Dice implements IGameComponent {
  readonly name: string;
  readonly type = "dice";

  constructor(name: string = "Dice") {
    this.name = name;
  }
}
