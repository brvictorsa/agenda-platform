// Aggregate root: Service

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

interface ServiceState {
    id: string;
    organizationId: string;
    name: ServiceName;
    description: ServiceDescription;
    status: ServiceStatus;
    createdAt: Date;
    updatedAt: Date;
}

export class Service {
    private constructor(private state: ServiceState) {}

    static create(input: CreateServiceInput): Service {

        if(!isUuid(input.id)) {
            throw new CatalogDomainError(
                "Service id must be valid UUID",
                "UUID_INVALID"
            );
        }
        if(!isUuid(input.organizationId)) {
            throw new CatalogDomainError(
                "Service organization id must be valid UUID",
                "UUID_INVALID"
            );
        }

        const createdAt = input.createdAt ?? new Date();

        validateDate(createdAt);

        return new Service({
            id: input.id,
            organizationId: input.organizationId,
            name: ServiceName.create(input.name),
            description: ServiceDescription.create(input.description),
            status: ServiceStatus.INACTIVE,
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

    get name(): string {
        return this.state.name.value;
    }

    get description(): string | null {
        return this.state.description.value;
    }

    get status(): ServiceStatus {
        return this.state.status;
    }

    get createdAt(): Date {
        return new Date(this.state.createdAt);
    }

    get updatedAt(): Date {
        return new Date(this.state.updatedAt);
    }

    rename(name: string): void {
        this.ensureNotArchived();
        this.state.name = ServiceName.create(name);
        this.touch();
    }

    updateDescription(description?: string | null): void {
        this.ensureNotArchived();
        this.state.description = ServiceDescription.create(description);
        this.touch();
    }

    deactivate(): void {
        this.ensureNotArchived();
        this.state.status = ServiceStatus.INACTIVE;
        this.touch();
    }

    archive(): void {
        this.state.status = ServiceStatus.ARCHIVED;
        this.touch();
    }

    private ensureNotArchived(): void {
        if (this.state.status === ServiceStatus.ARCHIVED) {
            throw new CatalogDomainError(
                "Archived services cannot be modified",
                "SERVICE_ARCHIVED"
            );
        }
    }

    private touch(): void {
        this.state.updatedAt = new Date();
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
