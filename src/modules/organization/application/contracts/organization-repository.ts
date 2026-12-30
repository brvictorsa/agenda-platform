import type { Unit } from "../../domain/entities/unit.js";
import type { Organization } from "../../domain/organization.js";

export interface OrganizationRepository {
    create(organization: Organization): Promise<void>; 

    addUnit(organizationId: string, unit: Unit): Promise<void>
}