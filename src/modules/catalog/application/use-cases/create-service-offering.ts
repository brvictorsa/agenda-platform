import { randomUUIDv7 } from "node:crypto";

import { ServiceOffering } from "@catalog/domain/entities/service-offering.js"; 

import { ServiceRepository } from "@catalog/application/contracts/service-repository.js";
import { ServiceOfferingRepository } from "@catalog/application/contracts/service-offering-repository.js";

import { OrganizationCatalogGateway } from "@catalog/application/contracts/organization-catalog.gateway.js";

import { CatalogApplicationError } from "@catalog/application/errors/catalog-application.error.js";

interface CreateServiceOfferingInput {
    organizationId: string;
    serviceId: string;
    unitId: string;
    price: string;
    durationMinutes: number;
}

export class CreateServiceOffering {
    constructor(
        private readonly serviceRepository: ServiceRepository,
        private readonly offeringRepository: ServiceOfferingRepository,
        private readonly organizationGateway: OrganizationCatalogGateway,
    ) {}

    async execute(input: CreateServiceOfferingInput): Promise<void> {
        const service = await this.serviceRepository.findById(input.organizationId, input.serviceId);

        if(!service){
            throw new CatalogApplicationError(
                "Service not found",
                "SERVICE_NOT_FOUND"
            );
        }

        const unitBelongsToOrganization = await this.organizationGateway.unitBelongsToOrganization(
            input.organizationId,
            input.unitId
        );

        if(!unitBelongsToOrganization){
            throw new CatalogApplicationError(
                "Unit not found in organization",
                "UNIT_NOT_FOUND"
            );
        }

        const existingOffering = await this.offeringRepository.findByServiceAndUnit(
            input.organizationId,
            input.serviceId,
            input.unitId
        );

        if(existingOffering){
            throw new CatalogApplicationError(
                "Service offering already exists for this unit",
                "SERVICE_OFFERING_ALREADY_EXISTS"
            );
        }

        const offering = ServiceOffering.create({
            id: randomUUIDv7(),
            organizationId: input.organizationId,
            serviceId: input.serviceId,
            unitId: input.unitId,
            price: input.price,
            durationMinutes: input.durationMinutes,
        });

        await this.offeringRepository.create(offering);
    }
}