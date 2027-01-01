// Aggregate root: Service

import { AggregateRoot } from "@shared/domain/aggregate-root.js";

import { ServiceName } from "@catalog/domain/value-objects/service-name.js";
import { ServiceDescription } from "@catalog/domain/value-objects/service-description.js";
import { ServiceStatus } from "@catalog/domain/value-objects/service-status.js";
import { CatalogDomainError } from "@catalog/domain/errors/catalog-domain.error.js";
import { isUuid } from "@shared/helpers/uuid-helper.js";

interface CreateServiceInput {
    id: string;
    organizationId: string;
    name: string;
    description?: string | null;
    createdAt?: Date;
}

export class Service extends AggregateRoot {
    private _name: ServiceName;
    private _description: ServiceDescription;
    private _status: ServiceStatus;
    private _updatedAt: Date;

    private constructor(
        id: string,
        public readonly organizationId: string,
        name: ServiceName,
        description: ServiceDescription,
        status: ServiceStatus,
        public readonly createdAt: Date,
        updatedAt: Date,
    ) {
        super(id);
        this._name = name;
        this._description = description;
        this._status = status;
        this._updatedAt = updatedAt;
    }

    static create(input: CreateServiceInput): Service {

        if(!isUuid(input.id)) {
            throw new CatalogDomainError(
                "Service id must be a valid UUID",
                "UUID_INVALID"
            );
        }
        if(!isUuid(input.organizationId)) {
            throw new CatalogDomainError(
                "Service organization id must be a valid UUID",
                "UUID_INVALID"
            );
        }

        const createdAt = input.createdAt ?? new Date();

        validateDate(createdAt);

        const service = new Service(
            input.id,
            input.organizationId,
            ServiceName.create(input.name),
            ServiceDescription.create(input.description),
            ServiceStatus.INACTIVE,
            new Date(createdAt),
            new Date(createdAt),
        );

        return service;
    }

    get name(): string {
        return this._name.value;
    }

    get description(): string | null {
        return this._description.value;
    }

    get status(): ServiceStatus {
        return this._status;
    }

    get updatedAt(): Date {
        return this._updatedAt;
    }
    
    rename(name: string): void {
        this.ensureNotArchived();
        this._name = ServiceName.create(name);
        this.touch();
    }

    updateDescription(description?: string | null): void {
        this.ensureNotArchived();
        this._description = ServiceDescription.create(description);
        this.touch();
    }

    activate(): void {
        this.ensureNotArchived();
        this._status = ServiceStatus.ACTIVE;
        this.touch();
    }

    deactivate(): void {
        this.ensureNotArchived();
        this._status = ServiceStatus.INACTIVE;
        this.touch();
    }

    archive(): void {
        this._status = ServiceStatus.ARCHIVED;
        this.touch();
    }

    private ensureNotArchived(): void {
        if (this._status === ServiceStatus.ARCHIVED) {
            throw new CatalogDomainError(
                "Archived services cannot be modified",
                "SERVICE_ARCHIVED"
            );
        }
    }

    private touch(): void {
        this._updatedAt = new Date();
    }
}

function validateDate(value: Date): void {
  if (Number.isNaN(value.getTime())) {
    throw new CatalogDomainError(
        "Service createdAt date.",
        "INVALID_DATE"
    );
  }
}
