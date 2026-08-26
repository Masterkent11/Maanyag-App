export interface IDomainEvent {
  eventId: string;
  occurredOn: Date;
  eventType: string;
}

export interface IDomainEventBus {
  publish(event: IDomainEvent): Promise<void>;
  subscribe(eventType: string, handler: (event: any) => Promise<void>): void;
}

class InMemoryEventBusImpl implements IDomainEventBus {
  private handlers: Map<string, Array<(event: any) => Promise<void>>> = new Map();

  public async publish(event: IDomainEvent): Promise<void> {
    const list = this.handlers.get(event.eventType) || [];
    await Promise.all(list.map((h) => h(event)));
  }

  public subscribe(eventType: string, handler: (event: any) => Promise<void>): void {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, []);
    }
    this.handlers.get(eventType)!.push(handler);
  }
}

export const eventBus = new InMemoryEventBusImpl();
