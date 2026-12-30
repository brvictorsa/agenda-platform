import { describe, expect, it, vi } from "vitest";

import { CreateUnit } from "../../../../src/modules/organization/application/use-cases/create-unit.js";
import { OrganizationNotFoundError } from "../../../../src/modules/organization/application/errors/organization-not-found.js"; 

const organizationId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

describe("CreateUnit", () => {
  it("creates a unit in an existing organization", async () => {
    const repository = {
      create: vi.fn(),
      addUnit: vi.fn().mockResolvedValue(undefined),
    };

    const useCase = new CreateUnit(repository);

    const result = await useCase.execute({
      organizationId,
      name: "Unidade Centro",
      timezone: "America/Sao_Paulo",
    });

    expect(repository.addUnit).toHaveBeenCalledOnce();
    expect(repository.addUnit).toHaveBeenCalledWith(
      organizationId,
      expect.objectContaining({
        name: expect.objectContaining({ value: "Unidade Centro" }),
        timezone: expect.objectContaining({
          value: "America/Sao_Paulo",
        }),
      }),
    );

    expect(result).toMatchObject({
      organizationId,
      name: "Unidade Centro",
      timezone: "America/Sao_Paulo",
    });
    expect(result.id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i      
    );
  });

  it("rejects an invalid organization ID", async () => {
    const repository = {
      create: vi.fn(),
      addUnit: vi.fn(),
    };

    const useCase = new CreateUnit(repository);

    await expect(
      useCase.execute({
        organizationId: "invalid",
        name: "Unidade Centro",
        timezone: "America/Sao_Paulo",
      }),
    ).rejects.toMatchObject({
      code: "ORGANIZATION_ID_INVALID",
    });

    expect(repository.addUnit).not.toHaveBeenCalled();
  });

  it("propagates organization not found", async () => {
    const repository = {
      create: vi.fn(),
      addUnit: vi.fn().mockRejectedValue(
        new OrganizationNotFoundError(organizationId),
      ),
    };

    const useCase = new CreateUnit(repository);

    await expect(
      useCase.execute({
        organizationId,
        name: "Unidade Centro",
        timezone: "America/Sao_Paulo",
      }),
    ).rejects.toBeInstanceOf(OrganizationNotFoundError);
  });

  it("rejects an invalid timezone before persistence", async () => {
    const repository = {
      create: vi.fn(),
      addUnit: vi.fn(),
    };

    const useCase = new CreateUnit(repository);

    await expect(
      useCase.execute({
        organizationId,
        name: "Unidade Centro",
        timezone: "Invalid/Timezone",
      }),
    ).rejects.toMatchObject({
      code: "TIMEZONE_INVALID",
    });

    expect(repository.addUnit).not.toHaveBeenCalled();
  });
});