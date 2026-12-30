export class OrganizationNotFoundError extends Error {
    readonly code = "ORGANIZATION_NOT_FOUND";

    constructor(organizationId: string) {
        super(`Organization ${organizationId} was not found.`);
        this.name = "OrganizationNotFoundError";
    }
}