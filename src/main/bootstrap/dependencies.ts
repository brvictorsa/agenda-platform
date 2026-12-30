import { PrismaOrganizationRepository } from "../../modules/organization/infrastructure/persistence/prisma-organization.repository.js";

// Use cases
import { 
    CreateOrganization as CreateOrganizationUseCase 
} from "../../modules/organization/application/use-cases/create-organization.js";

export function buildDependencies() {
    const organizationRepository = new PrismaOrganizationRepository();

    return {
        createOrganization: new CreateOrganizationUseCase(organizationRepository),
    }
}