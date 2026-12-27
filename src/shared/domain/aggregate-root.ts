import { Entity } from "./entity.js";
import type { DomainEvent } from "./domain-event.js";

export abstract class AggregateRoot<TId extends string = string>
  extends Entity<TId> {
  private readonly events: DomainEvent[] = [];

  protected addDomainEvent(event: DomainEvent): void {
    this.events.push(event);
  }

  pullDomainEvents(): DomainEvent[] {
    return this.events.splice(0, this.events.length);
  }
}
