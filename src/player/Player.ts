export class Player {
  readonly name: string;
  private _knowsRules: boolean = false;

  constructor(name: string) {
    this.name = name;
  }

  get knowsRules(): boolean {
    return this._knowsRules;
  }

  learnRules(): void {
    this._knowsRules = true;
  }
}
