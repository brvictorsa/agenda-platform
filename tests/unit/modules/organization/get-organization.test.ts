import { describe, expect, it, vi } from "vitest";
import { GetOrganization } from "../../../../src/modules/organization/application/use-cases/get-organization.js";

const organizationId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

describe('GetOrganization Unit Tests', () => {
    it('returns the organization when found', async () => {
        const organization = {
            id: organizationId,
            name: "Organização de Teste",
            createdAt: "2026-12-31T10:00:00.000Z",
            updatedAt: "2026-12-31T10:00:00.000Z",
            units: [],
        };

        const queryRepositoryMock = {
            findById: vi.fn().mockResolvedValue(organization),
            listUnits: vi.fn(),
        };

        const useCase = new GetOrganization(queryRepositoryMock);
        
        await expect(
            useCase.execute({ organizationId })
        ).resolves.toEqual(organization);

        expect(queryRepositoryMock.findById).toHaveBeenCalledTimes(1);
    });

    it('returns null when organization does not exist', async () => {
        const queryRepositoryMock = {
            findById: vi.fn().mockResolvedValue(null),
            listUnits: vi.fn(),
        };

        const useCase = new GetOrganization(queryRepositoryMock);

        await expect(
            useCase.execute({ organizationId })
        ).resolves.toEqual(null);

        expect(queryRepositoryMock.findById).toHaveBeenCalledTimes(1);
    });

    it('rejects an invalid UUID', async () => {
        const queryRepositoryMock = {
            findById: vi.fn(),
            listUnits: vi.fn(),
        };

        const useCase = new GetOrganization(queryRepositoryMock);

        await expect(
            useCase.execute({ organizationId: "invalid-id "})
        ).rejects.toMatchObject({
            code: "ORGANIZATION_ID_INVALID"
        });

        expect(queryRepositoryMock.findById).not.toHaveBeenCalled();
    });
});