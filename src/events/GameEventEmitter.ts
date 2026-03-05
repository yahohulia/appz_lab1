type Listener<T> = (data: T) => void;

export class GameEventEmitter<TEvents extends Record<string, unknown> = Record<string, unknown>> {
  private readonly listeners: Partial<{
    [K in keyof TEvents]: Array<Listener<TEvents[K]>>;
  }> = {};

  on<K extends keyof TEvents>(event: K, listener: Listener<TEvents[K]>): this {
    if (!this.listeners[event]) this.listeners[event] = [];
    (this.listeners[event] as Array<Listener<TEvents[K]>>).push(listener);
    return this;
  }

  off<K extends keyof TEvents>(event: K, listener: Listener<TEvents[K]>): this {
    const list = this.listeners[event];
    if (list) {
      const idx = list.indexOf(listener as Listener<TEvents[K]>);
      if (idx !== -1) list.splice(idx, 1);
    }
    return this;
  }

  emit<K extends keyof TEvents>(event: K, data: TEvents[K]): void {
    this.listeners[event]?.forEach((l) => l(data as TEvents[K]));
  }
}
