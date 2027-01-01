import { PrismaOrganizationRepository } from "@organization/infrastructure/persistence/prisma-organization.repository.js";
import { PrismaOrganizationQueryRepository } from "@organization/infrastructure/persistence/prisma-organization-query.repository.js";

import { 
    CreateOrganization as CreateOrganizationUseCase 
} from "@organization/application/use-cases/create-organization.js";

import { 
    CreateUnit as CreateUnitUseCase 
} from "@organization/application/use-cases/create-unit.js";

import { 
    GetOrganization as GetOrganizationUseCase
} from "@organization/application/use-cases/get-organization.js";

import { 
    ListUnits as ListUnitsUseCase 
} from "@organization/application/use-cases/list-units.js";

export function buildDependencies() {
    const organizationRepository = new PrismaOrganizationRepository();
    const organizationQueryRepository = new PrismaOrganizationQueryRepository();

    return {
        createOrganization: new CreateOrganizationUseCase(organizationRepository),
        createUnit: new CreateUnitUseCase(organizationRepository),
        getOrganization: new GetOrganizationUseCase(organizationQueryRepository),
        listUnits: new ListUnitsUseCase(organizationQueryRepository),
    }
}