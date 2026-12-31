import type { 
    OrganizationReadModel,
    ListUnitsQuery,
    PaginatedResult,
    UnitReadModel, 
} from "./organization-read-models.js";

export interface OrganizationQueryRepository {
    
    findById(organizationId: string): Promise<OrganizationReadModel | null>;

    listUnits(query: ListUnitsQuery): Promise<PaginatedResult<UnitReadModel> | null>;
}