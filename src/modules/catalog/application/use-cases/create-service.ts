import { randomUUIDv7 } from "node:crypto";

import { Service } from "@catalog/domain/entities/service.js";
import { ServiceRepository } from "@catalog/application/contracts/service-repository.js";
import { OrganizationCatalogGateway } from "@catalog/application/contracts/organization-catalog.gateway.js";

import { CatalogApplicationError } from "@catalog/application/errors/catalog-application.error.js";

export interface CreateServiceInput {
    organizationId: string;
    name: string;
    description?: string | null;
}

export class CreateService {
    constructor(
        private readonly serviceRepository: ServiceRepository,
        private readonly organizationGateway: OrganizationCatalogGateway,
    ) {}

    async execute(input: CreateServiceInput): Promise<void> {
        const organizationExists = await this.organizationGateway.organizationExists(input.organizationId);

        if(!organizationExists){
            throw new CatalogApplicationError(
                "Organization not found",
                "ORGANIZATION_NOT_FOUND"
            );
        }

        const service = Service.create({
            id: randomUUIDv7(),
            organizationId: input.organizationId,
            name: input.name,
            description: input.description,
        });

        await this.serviceRepository.create(service);
    }
}
