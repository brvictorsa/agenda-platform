import type { Organization } from "../../domain/organization.js";

export interface OrganizationRepository {
    create(organization: Organization): Promise<void>; 
}