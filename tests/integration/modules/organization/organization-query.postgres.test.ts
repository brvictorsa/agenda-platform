import { afterAll, describe, expect, it } from "vitest";
import { randomUUIDv7 } from "node:crypto";

import { db } from "../../../../src/prisma/db.js";
import { Organization } from  "../../../../src/modules/organization/domain/organization.js";
import { PrismaOrganizationRepository } from  "../../../../src/modules/organization/infrastructure/persistence/prisma-organization.repository.js";
import { PrismaOrganizationQueryRepository } from  "../../../../src/modules/organization/infrastructure/persistence/prisma-organization-query.repository.js";
import { GetOrganization } from "../../../../src/modules/organization/application/use-cases/get-organization.js";

import { ListUnits } from "../../../../src/modules/organization/application/use-cases/list-units.js";

const writeRepository = new PrismaOrganizationRepository();
const queryRepository = new PrismaOrganizationQueryRepository();


async function createTestOrganization(organizationId: string, name: string) {
    const organization = Organization.create({
        id: organizationId,
        name,
        firstUnit: {
            id: randomUUIDv7(),
            name: "Matriz",
            timezone: "America/Sao_Paulo",
        },
    });

    await writeRepository.create(organization);
}

async function cleanOrganization(organizationId: string) {
    await db.execute(
        db.raw.sql`
        DELETE FROM "units"
        WHERE "organization_id" = ${organizationId}
        `.affectedCount().build(),
    );

    await db.execute(
        db.raw.sql`
        DELETE FROM "organizations"
        WHERE "id" = ${organizationId}
        `.affectedCount().build(),
    );
}

afterAll(async () => {
    await db.close();
});

describe("Organization queries - PostgreSQL", () => {
    it("gets an organization with its units", async () => {
        const organizationId = randomUUIDv7();

        try {
            await createTestOrganization(
                organizationId,
                "Organização A",
            );

            const useCase = new GetOrganization(queryRepository);

            const result = await useCase.execute({ organizationId });

            expect(result).not.toBeNull();
            expect(result?.id).toBe(organizationId);
            expect(result?.units).toHaveLength(1);
            expect(result?.units[0].name).toBe("Matriz");
        } finally {
            await cleanOrganization(organizationId);
        }
    });

    it("paginates units without returning another organization's units", async () => {
        const organizationA = randomUUIDv7();
        const organizationB = randomUUIDv7();

        try {
            await createTestOrganization(organizationA, "Organização A");
            await createTestOrganization(organizationB, "Organização B");

            // Adiciona mais duas unidades à organização A.
            for (const name of ["Filial A", "Filial B"]) {
                await db.orm.public.Unit.create({
                    id: randomUUIDv7(),
                    organizationId: organizationA,
                    name,
                    timezone: "America/Sao_Paulo",
                });
            }

            // Adiciona uma unidade à organização B.
            await db.orm.public.Unit.create({
                id: randomUUIDv7(),
                organizationId: organizationB,
                name: "Unidade Exclusiva B",
                timezone: "America/Fortaleza",
            });

            const useCase = new ListUnits(queryRepository);

            const page1 = await useCase.execute({
                organizationId: organizationA,
                page: 1,
                pageSize: 2,
            });

            const page2 = await useCase.execute({
                organizationId: organizationA,
                page: 2,
                pageSize: 2,
            });

            expect(page1).not.toBeNull();
            expect(page1?.items).toHaveLength(2);
            expect(page1?.totalItems).toBe(3);
            expect(page1?.totalPages).toBe(2);

            expect(page2?.items).toHaveLength(1);
            expect(page2?.totalItems).toBe(3);

            const allItems = [
                ...(page1?.items ?? []),
                ...(page2?.items ?? []),
            ];

            expect(new Set(allItems.map((unit) => unit.id)).size).toBe(3);

            expect(
                allItems.every((unit) => unit.name !== "Unidade Exclusiva B"),
            ).toBe(true);
        } finally {
            await cleanOrganization(organizationA);
            await cleanOrganization(organizationB);
        }
    });

    it("returns null when the organization does not exist", async () => {
        const useCase = new ListUnits(queryRepository);

        const result = await useCase.execute({
            organizationId: randomUUIDv7(),
        });

        expect(result).toBeNull();
    });
});

