import { afterAll, describe, expect, it } from "vitest";
import { randomUUIDv7 } from "node:crypto";
import { db } from "../../../../src/prisma/db.js";
import { Organization } from "../../../../src/modules/organization/domain/organization.js";
import { Unit } from "../../../../src/modules/organization/domain/entities/unit.js";
import { PrismaOrganizationRepository } from "../../../../src/modules/organization/infrastructure/persistence/prisma-organization.repository.js";
import { CreateUnit } from "../../../../src/modules/organization/application/use-cases/create-unit.js";

const repository = new PrismaOrganizationRepository();

function createOrganization(
  id: string,
  unitId: string,
  unitName = "Unidade Matriz",
) {
  return Organization.create({
    id,
    name: "Organização de Teste",
    firstUnit: {
      id: unitId,
      name: unitName,
      timezone: "America/Sao_Paulo",
    },
  });
}

async function cleanOrganization(organizationId: string) {
  await db.execute(
    db.raw.sql`
      DELETE FROM "units"
      WHERE "organization_id" = ${organizationId}::uuid
    `.affectedCount().build(),
  );

  await db.execute(
    db.raw.sql`
      DELETE FROM "organizations"
      WHERE "id" = ${organizationId}::uuid
    `.affectedCount().build(),
  );
}

afterAll(async () => {
  await db.close();
});

describe("Organization - PostgreSQL integration", () => {
    it("persists an organization and its first unit", async () => {
        const organizationId = randomUUIDv7();
        const unitId = randomUUIDv7();

        try {
        const organization = createOrganization(
            organizationId,
            unitId,
        );

        await repository.create(organization);

        const persistedOrganization =
            await db.orm.public.Organization
                .where({ id: organizationId })
                .first();

        const persistedUnit =
            await db.orm.public.Unit
                .where({ id: unitId })
                .first();

        expect(persistedOrganization).not.toBeNull();

        expect(persistedUnit).toMatchObject({
            id: unitId,
            organizationId,
            name: "Unidade Matriz",
            timezone: "America/Sao_Paulo",
        });
        } finally {
            await cleanOrganization(organizationId);
        }
    });

    it("rolls back the organization when first unit insertion fails", async () => {
        const organizationId = randomUUIDv7();
        const unitId = randomUUIDv7();

        // add temporary constraint
        const constraintName = "units_test_rollback_guard";

        await db.execute(
            db.raw.sql`
                ALTER TABLE "units"
                ADD CONSTRAINT "units_test_rollback_guard"
                CHECK ("name" <> 'ROLLBACK_TEST')
            `.affectedCount().build()
        );

        try {
            const organization = createOrganization(
                organizationId,
                unitId,
                "ROLLBACK_TEST",
            );

            await expect(repository.create(organization)).rejects.toBeDefined();

            const persistedOrganization =
                await db.orm.public.Organization
                .where({ id: organizationId })
                .first();

            const persistedUnits =
                await db.orm.public.Unit
                .where({ organizationId })
                .all();

            expect(persistedOrganization).toBeNull();
            expect(persistedUnits).toHaveLength(0);

        } finally {

            // drop temporary contraint
            await db.execute(
                db.raw.sql`
                    ALTER TABLE "units"
                    DROP CONSTRAINT IF EXISTS "units_test_rollback_guard"
                `.affectedCount().build(),
        );

            await cleanOrganization(organizationId);
        }
    });

    it("adds a unit to an existing organization", async () => {
        const organizationId = randomUUIDv7();
        const firstUnitId = randomUUIDv7();

        try {
            await repository.create(
                createOrganization(organizationId, firstUnitId)
            );

            const createUnit = new CreateUnit(repository);

            const createdUnit = await createUnit.execute({
                organizationId,
                name: "Unidade Filial",
                timezone: "America/Fortaleza",
            });

            const persistedUnits =
                await db.orm.public.Unit
                .where({ organizationId })
                .all();

            expect(createdUnit).toMatchObject({
                organizationId,
                name: "Unidade Filial",
                timezone: "America/Fortaleza",
            });

            expect(persistedUnits).toHaveLength(2);

            expect(persistedUnits).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        id: firstUnitId,
                        name: "Unidade Matriz",
                    }),
                    expect.objectContaining({
                        id: createdUnit.id,
                        name: "Unidade Filial",
                    })
                ]),
            );
        } finally {
            await cleanOrganization(organizationId);
        }
    });

    it("does not create a unit for a nonexistent organization", async () => {
        const createUnit = new CreateUnit(repository);
        const organizationId = randomUUIDv7();

        await expect(
            createUnit.execute({
                organizationId,
                name: "Unidade Inválida",
                timezone: "America/Sao_Paulo",
            }),
        ).rejects.toMatchObject({
            code: "ORGANIZATION_NOT_FOUND",
        });

        const persistedUnits = 
            await db.orm.public.Unit
                .where({ organizationId })
                .all();

        expect(persistedUnits).toHaveLength(0);
    });
});
