import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { randomUUIDv7 } from "node:crypto";
import { db } from "../../../../src/prisma/db.js";
import { Organization } from "../../../../src/modules/organization/domain/organization.js";

import { all } from "@prisma/orm-family-sql/orm-client";
import {
  PrismaOrganizationRepository
} from "../../../../src/modules/organization/infrastructure/persistence/prisma-organization.repository.js";

describe("PrismaOrganizationRepository", () => {
  const repository = new PrismaOrganizationRepository();

  beforeAll(async () => {
    // O banco de teste deve estar migrado antes da execução.
  });

  afterEach(async() => {
    await db.orm.public.Unit.where((o) => o.id.isNotNull()).deleteAll();
    await db.orm.public.Organization.where((o) => o.id.isNotNull()).deleteAll();
  });

  afterAll(async () => {
    await db.close();
  });

  it("persists organization and first unit atomically", async () => {
    const organizationId = randomUUIDv7();
    const unitId = randomUUIDv7();

    const organization = Organization.create({
        id: organizationId,
        name: "Integration Studio",

        firstUnit: {
            id: unitId,
            name: "Main Unit",
            timezone: "America/Sao_Paulo"
        }
    });

    await repository.create(organization);

    const query = db.raw.sql`
        SELECT
            o."id"   AS "organizationId",
            o."name" AS "organizationName",
            u."id"   AS "unitId",
            u."name" AS "unitName"
        FROM "organizations" o
        INNER JOIN "units" u
            ON u."organization_id" = o."id"
        WHERE o."id" = ${organizationId}
    `.returnsRow({
        organizationId:   { codecId: 'pg/uuid@1' },
        organizationName: { codecId: 'pg/text@1' },
        unitId:           { codecId: 'pg/uuid@1' },
        unitName:         { codecId: 'pg/text@1' },
    })
    .build();

    const rows = await db.query(query);

    expect(rows).toHaveLength(1);
    expect(rows[0].organizationName).toBe("Integration Studio");
    expect(rows[0].unitName).toBe("Main Unit");
  });
});