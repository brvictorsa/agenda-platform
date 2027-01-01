import type { 
    OrganizationReadModel,
    ListUnitsQuery,
    PaginatedResult,
    UnitReadModel, 
} from "@organization/application/contracts/organization-read-models.js";

export interface OrganizationQueryRepository {
    
    findById(organizationId: string): Promise<OrganizationReadModel | null>;

    listUnits(query: ListUnitsQuery): Promise<PaginatedResult<UnitReadModel> | null>;
}