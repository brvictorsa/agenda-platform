import { DomainError } from "@shared/domain/domain-error.js";
import { isUuid } from "@shared/helpers/uuid-helper.js";
import { OrganizationReadModel } from "@organization/application/contracts/organization-read-models.js";
import { OrganizationQueryRepository } from "@organization/application/contracts/organization-query-repository.js";

export interface GetOrganizationInput {
    organizationId: string;
}

export class GetOrganization {

    constructor(private readonly queryRepository: OrganizationQueryRepository) {}

    async execute(input: GetOrganizationInput): Promise<OrganizationReadModel | null> {
        if(!isUuid(input.organizationId)){
            throw new DomainError(
                "Organization ID is invalid",         
                "ORGANIZATION_ID_INVALID"
            );
        }

        const organization = await this.queryRepository.findById(input.organizationId);

        if(!organization) return null;

        return organization;
    }

    
}
