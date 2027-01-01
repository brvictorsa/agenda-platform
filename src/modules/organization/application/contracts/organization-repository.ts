import type { Unit } from "@organization/domain/entities/unit.js";
import type { Organization } from "@organization/domain/organization.js";

export interface OrganizationRepository {
    create(organization: Organization): Promise<void>; 

    addUnit(organizationId: string, unit: Unit): Promise<void>
}