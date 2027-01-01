// Aggregate root: ServiceOffering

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

export class ServiceOffering {
  private constructor(private state: ServiceOfferingState) {}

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

    return new ServiceOffering({
      id: input.id,
      organizationId: input.organizationId,
      serviceId: input.serviceId,
      unitId: input.unitId,
      price: ServicePrice.create(input.price),
      duration: ServiceDuration.create(input.durationMinutes),
      status: ServiceOfferingStatus.INACTIVE,
      createdAt: new Date(createdAt),
      updatedAt: new Date(createdAt),
    });
  }

  get id(): string {
    return this.state.id;
  }

  get organizationId(): string {
    return this.state.organizationId;
  }

  get serviceId(): string {
    return this.state.serviceId;
  }

  get unitId(): string {
    return this.state.unitId;
  }

  get price(): string {
    return this.state.price.value;
  }

  get durationMinutes(): number {
    return this.state.duration.value;
  }

  get status(): ServiceOfferingStatus {
    return this.state.status;
  }

  get createdAt(): Date {
    return new Date(this.state.createdAt);
  }

  get updatedAt(): Date {
    return new Date(this.state.updatedAt);
  }

  updatePrice(price: string): void {
    this.state.price = ServicePrice.create(price);
    this.touch();
  }

  updateDuration(durationMinutes: number): void {
    this.state.duration = ServiceDuration.create(durationMinutes);
    this.touch();
  }

  activate(): void {
    this.state.status = ServiceOfferingStatus.ACTIVE;
    this.touch();
  }

  deactivate(): void {
    this.state.status = ServiceOfferingStatus.INACTIVE;
    this.touch();
  }

  private touch(): void {
    this.state.updatedAt = new Date();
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

