import { CreateOrganizationUseCase } from "../../modules/organization/application/use-cases/create-organization.js";
import { PrismaOrganizationRepository } from "../../modules/organization/infrastructure/persistence/prisma-organization.repository.js";

export function buildDependencies() {
    const organizationRepository = new PrismaOrganizationRepository();

    return {
        createOrganizationUseCase: new CreateOrganizationUseCase(organizationRepository),
    }
}