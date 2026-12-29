import type { OrganizationRepository } from "../../application/contracts/organization-repository.js";
import type { Organization } from "../../domain/organization.js";
import { db } from "../../../../prisma/db.js";

export class PrismaOrganizationRepository implements OrganizationRepository {
    
    async create(organization: Organization): Promise<void> {
        
        await db.transaction(async (tx) => {

            const organizationInsert = tx.raw.sql`
                INSERT INTO "organizations" ("id", "name", "created_at", "updated_at")
                VALUES (
                    ${organization.id},
                    ${organization.name.value},
                    ${organization.createdAt.toISOString()},
                    ${organization.createdAt.toISOString()}
                )
            `.affectedCount().build();

            await tx.execute(organizationInsert);

            for(const unit of organization.units) {

                const unitInsert = tx.raw.sql`
                    INSERT INTO "units" ("id", "organization_id", "name", "timezone", "created_at", "updated_at")
                    VALUES (
                        ${unit.id},
                        ${organization.id},
                        ${unit.name.value},
                        ${unit.timezone.value},
                        ${organization.createdAt.toISOString()},
                        ${organization.createdAt.toISOString()}
                    )
                `.affectedCount().build();

                await tx.execute(unitInsert);
            }
        });
    }
}