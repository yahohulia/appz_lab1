import { IGameComponent } from "./IGameComponent";

export class Cards implements IGameComponent {
  readonly name: string;
  readonly type = "cards";

  constructor(name: string = "Cards") {
    this.name = name;
  }
}
