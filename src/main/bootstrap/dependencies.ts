import { PrismaOrganizationRepository } from "../../modules/organization/infrastructure/persistence/prisma-organization.repository.js";
import { PrismaOrganizationQueryRepository } from "../../modules/organization/infrastructure/persistence/prisma-organization-query.repository.js";

import { 
    CreateOrganization as CreateOrganizationUseCase 
} from "../../modules/organization/application/use-cases/create-organization.js";

import { 
    CreateUnit as CreateUnitUseCase 
} from "../../modules/organization/application/use-cases/create-unit.js";

import { 
    GetOrganization as GetOrganizationUseCase
} from "../../modules/organization/application/use-cases/get-organization.js";

import { 
    ListUnits as ListUnitsUseCase 
} from '../../modules/organization/application/use-cases/list-units.js';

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