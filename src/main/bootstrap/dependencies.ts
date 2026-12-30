import { PrismaOrganizationRepository } from "../../modules/organization/infrastructure/persistence/prisma-organization.repository.js";

import { 
    CreateOrganization as CreateOrganizationUseCase 
} from "../../modules/organization/application/use-cases/create-organization.js";
import { 
    CreateUnit as CreateUnitUseCase 
} from "../../modules/organization/application/use-cases/create-unit.js";


export function buildDependencies() {
    const organizationRepository = new PrismaOrganizationRepository();

    return {
        createOrganization: new CreateOrganizationUseCase(organizationRepository),
        createUnit: new CreateUnitUseCase(organizationRepository),
    }
}