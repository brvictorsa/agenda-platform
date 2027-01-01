import type { OrganizationQueryRepository } from "@organization/application/contracts/organization-query-repository.js";

import type { 
    OrganizationReadModel,
    ListUnitsQuery,
    PaginatedResult,
    UnitReadModel, 
} from "@organization/application/contracts/organization-read-models.js";

import { db } from "../../../../prisma/db.js";

export class PrismaOrganizationQueryRepository implements OrganizationQueryRepository {
    
    async findById(organizationId: string): Promise<OrganizationReadModel | null> {
        const organization = await db.orm.public.Organization
            .include("units", (units) => 
                units.orderBy([
                    (unit) => unit.createdAt.asc(),
                    (unit) => unit.id.asc(),
                ])
            )
            .where({ id: organizationId })
            .first();

        if(!organization) return null;

        return {
            id: organization.id,
            name: organization.name,
            createdAt: organization.createdAt.toISOString(),
            updatedAt: organization.updatedAt.toISOString(),
            units: organization.units.map(mapUnit),
        }
    }

    async listUnits(query: ListUnitsQuery): Promise<PaginatedResult<UnitReadModel> | null> {
        const organization = await db.orm.public.Organization
            .include("units", (units) => 
                units.orderBy([
                    (unit) => unit.createdAt.asc(),
                    (unit) => unit.id.asc(),
                ])
            )
            .where({ id: query.organizationId })
            .first();

        if(!organization) return null;

        const offset = (query.page - 1) * query.pageSize;

        const [units, count] = await Promise.all([
            db.orm.public.Unit
                .where({ organizationId: query.organizationId })
                .orderBy([
                    (unit) => unit.createdAt.asc(),
                    (unit) => unit.id.asc()
                ])
                .offset(offset)
                .limit(query.pageSize)
                .all(),

            db.orm.public.Unit
                .where({ organizationId: query.organizationId })
                .aggregate((agg) => ({
                    total: agg.count()
                })),

        ]);

        const totalPages = Math.ceil(count.total / query.pageSize);

        return {
            items: units.map(mapUnit),
            page: query.page,
            pageSize: query.pageSize,
            totalItems: count.total,
            totalPages,
        }
    }

}

function mapUnit(unit: {
    id: string;
    name: string;
    timezone: string;
    createdAt: Date;
    updatedAt: Date;
}): UnitReadModel {
    return {
        id: unit.id,
        name: unit.name,
        timezone: unit.timezone,
        createdAt: unit.createdAt.toISOString(),
        updatedAt: unit.updatedAt.toISOString(),
    };
}