export interface OrganizationCatalogGateway {
    organizationExists(organizationId: string): Promise<boolean>;

    unitBelongsToOrganization(organizationId: string, unitId: string): Promise<boolean>;
}