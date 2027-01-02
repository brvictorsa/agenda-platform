import type { ServiceStatus } from "@catalog/domain/value-objects/service-status.js";

import type {
    ServiceQueryRepository,
    ServiceListItem,
    PaginatedResult,
} from "@catalog/application/contracts/service-query-repository.js";

import { CatalogApplicationError } from "@catalog/application/errors/catalog-application.error.js";

interface ListServicesInput {
    organizationId: string;
    unitId?: string;
    status?: ServiceStatus;
    search?: string;
    page?: number;
    pageSize?: number;
}

export class ListServices {
    constructor(
        private readonly serviceQueryRepository: ServiceQueryRepository,
    ) {}

    async execute(input: ListServicesInput): Promise<PaginatedResult<ServiceListItem>> {
        const page = input.page ?? 1;
        const pageSize = input.pageSize ?? 20;

        if (!Number.isSafeInteger(page) || page < 1) {
            throw new CatalogApplicationError(
                "Page must be a positive integer.",
                "INVALID_PAGINATION",
            );
        }

        if (!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 100) {
            throw new CatalogApplicationError(
                "Page size must be between 1 and 100.",
                "INVALID_PAGINATION",
            );
        }

        return this.serviceQueryRepository.list({
            organizationId: input.organizationId,
            unitId: input.unitId,
            status: input.status,
            search: input.search?.trim() || undefined,
            page,
            pageSize,
        });
    }
}