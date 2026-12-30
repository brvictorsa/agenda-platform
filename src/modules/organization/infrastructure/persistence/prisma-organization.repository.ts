import type { OrganizationRepository } from "../../application/contracts/organization-repository.js";
import type { Organization } from "../../domain/organization.js";
import type { Unit } from "../../domain/entities/unit.js";
import { db } from "../../../../prisma/db.js";

import { OrganizationNotFoundError } from "../../application/errors/organization-not-found.js";

export class PrismaOrganizationRepository implements OrganizationRepository {
    
    async create(organization: Organization): Promise<void> {

        await db.transaction(async (tx) => {
            await tx.orm.public.Organization.create({
                id: organization.id,
                name: organization.name.value,
            });

            for (const unit of organization.getUnits()) {
                await tx.orm.public.Unit.create({
                    id: unit.id,
                    organizationId: organization.id,
                    name: unit.name.value,
                    timezone: unit.timezone.value,
                });
            }
        });
    }

    async addUnit(organizationId: string, unit: Unit): Promise<void> {
        await db.transaction(async (tx) => {
            const organization = await tx.orm.public.Organization.where({ id: organizationId }).first();

            if(!organization){
                throw new OrganizationNotFoundError(organizationId);
            }

            await tx.orm.public.Unit.create({
                id: unit.id,
                organizationId,
                name: unit.name.value,
                timezone: unit.timezone.value
            });
        });
    }
}