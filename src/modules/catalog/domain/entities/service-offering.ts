// Aggregate root: ServiceOffering

import { AggregateRoot } from "@shared/domain/aggregate-root.js";
import { ServicePrice } from "@catalog/domain/value-objects/service-price.js";
import { ServiceDuration } from "@catalog/domain/value-objects/service-duration.js";
import { ServiceOfferingStatus } from "@catalog/domain/value-objects/service-offering-status.js";
import { CatalogDomainError } from "@catalog/domain/errors/catalog-domain.error.js";
import { isUuid } from "@shared/helpers/uuid-helper.js";

interface CreateServiceOfferingInput {
  id: string;
  organizationId: string;
  serviceId: string;
  unitId: string;
  price: string;
  durationMinutes: number;
  createdAt?: Date;
}

interface ServiceOfferingState {
  id: string;
  organizationId: string;
  serviceId: string;
  unitId: string;
  price: ServicePrice;
  duration: ServiceDuration;
  status: ServiceOfferingStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class ServiceOffering extends AggregateRoot {

  private _price: ServicePrice;
  private _duration: ServiceDuration;
  private _status: ServiceOfferingStatus;
  private _updatedAt: Date;

  private constructor(
    id: string,
    public readonly organizationId: string,
    public readonly serviceId: string,
    public readonly unitId: string,
    price: ServicePrice,
    durattion: ServiceDuration,
    status: ServiceOfferingStatus,
    public readonly createdAt: Date,
    updatedAt: Date,
  ) {
    super(id);
    this._price = price;
    this._duration = durattion;
    this._status = status;
    this._updatedAt = updatedAt;
  }

  static create(input: CreateServiceOfferingInput): ServiceOffering {

    if(!isUuid(input.id)) {
        throw new CatalogDomainError(
            "Service offering id must be valid UUID",
            "UUID_INVALID"
        );
    }
    if(!isUuid(input.organizationId)) {
        throw new CatalogDomainError(
            "Service offering organization id must be valid UUID",
            "UUID_INVALID"
        );
    }
    if(!isUuid(input.serviceId)) {
        throw new CatalogDomainError(
            "Service offering service id must be valid UUID",
            "UUID_INVALID"
        );
    }
    if(!isUuid(input.unitId)) {
        throw new CatalogDomainError(
            "Service unit id must be valid UUID",
            "UUID_INVALID"
        );
    }

    const createdAt = input.createdAt ?? new Date();
    validateDate(createdAt);

    const serviceOffering = new ServiceOffering(
        input.id,
        input.organizationId,
        input.serviceId,
        input.unitId,
        ServicePrice.create(input.price),
        ServiceDuration.create(input.durationMinutes),
        ServiceOfferingStatus.INACTIVE,
        new Date(createdAt),
        new Date(createdAt),
    );

    return serviceOffering;
  }
  
  get price(): string {
    return this._price.value;
  }
  
  get durationMinutes(): number {
    return this._duration.value;
  }

  get status(): ServiceOfferingStatus {
    return this._status;
  }

  get updatedAt(): Date {
    return new Date(this._updatedAt);
  }

  updatePrice(price: string): void {
    this._price = ServicePrice.create(price);
    this.touch();
  }

  updateDuration(durationMinutes: number): void {
    this._duration = ServiceDuration.create(durationMinutes);
    this.touch();
  }

  activate(): void {
    this._status = ServiceOfferingStatus.ACTIVE;
    this.touch();
  }

  deactivate(): void {
    this._status = ServiceOfferingStatus.INACTIVE;
    this.touch();
  }

  private touch(): void {
    this._updatedAt = new Date();
  }
}

function validateDate(value: Date): void {
  if (Number.isNaN(value.getTime())) {
    throw new CatalogDomainError(
        "Service offering createdAt date.",
        "INVALID_DATE"
    );
  }
}

