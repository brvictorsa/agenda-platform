import { isUuid } from "@shared/helpers/uuid-helper.js";
import { DomainError } from "@shared/domain/domain-error.js";
import { PaginatedResult, UnitReadModel } from '@organization/application/contracts/organization-read-models.js';
import { OrganizationQueryRepository } from "@organization/application/contracts/organization-query-repository.js";

export interface ListUnitsInput {
    organizationId: string;
    page?: number;
    pageSize?: number;
}

export class ListUnits {
    private static readonly DEFAULT_PAGE = 1;
    private static readonly DEFAULT_PAGE_SIZE = 20;
    private static readonly MAX_PAGE_SIZE = 100;

    constructor(private readonly queryRepository: OrganizationQueryRepository) {}

    async execute(input: ListUnitsInput): Promise<PaginatedResult<UnitReadModel> | null> {
        if(!isUuid(input.organizationId)){
            throw new DomainError(
                "Organization ID is invalid",
                "ORGANIZATION_ID_INVALID"
            );
        }

        const page = input.page ?? ListUnits.DEFAULT_PAGE;
        const pageSize = input.pageSize ?? ListUnits.DEFAULT_PAGE_SIZE;

        if(!Number.isSafeInteger(page) || page < 1){
            throw new DomainError(
                "Page must be a positive integer",
                "PAGINATION_PAGE_INVALID"
            );
        }

        if(!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > ListUnits.MAX_PAGE_SIZE){
            throw new DomainError(
                "Organization ID is invalid",
                "PAGINATION_PAGE_SIZE_INVALID"
            );
        }

        return this.queryRepository.listUnits({
            organizationId: input.organizationId,
            page,
            pageSize,
        });
    } 
}
