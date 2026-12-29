import type { OrganizationRepository } from "../../application/contracts/organization-repository.js";
import type { Organization } from "../../domain/organization.js";
import { db } from "../../../../prisma/db.js";
import { param } from "@prisma/orm-postgres/runtime";
import { ParamRef } from "@prisma/orm-family-sql/relational-core";

export class PrismaOrganizationRepository implements OrganizationRepository {
    
    async create(organization: Organization): Promise<void> {
        
        await db.transaction(async (tx) => {

            const organizationInsert = tx.raw.sql`
                INSERT INTO organizations ("id", "name", "created_at", "updated_at")
                VALUES (
                    ${organization.id},
                    ${organization.name.value},
                    ${this.getDateValueToInsert(organization.createdAt)},
                    ${this.getDateValueToInsert(organization.createdAt)},
                )
            `.affectedCount().build();

            await tx.execute(organizationInsert);

            for(const unit of organization.units) {

                const unitInsert = tx.raw.sql`
                    INSERT INTO ("id", "organization_id", "name", "timezone", "created_at", "updated_at")
                    VALUES (
                        ${unit.id},
                        ${organization.id},
                        ${unit.name.value},
                        ${unit.timezone.value},
                        ${this.getDateValueToInsert(organization.createdAt)},
                        ${this.getDateValueToInsert(organization.createdAt)},
                    )
                `.affectedCount().build();

                await tx.execute(unitInsert);
            }
        });
    }

    private getDateValueToInsert(value: Date): ParamRef {
        return param(value, { codecId: "pg/timestamptz-date@1" });
    }
}