import { describe, expect, it, vi } from "vitest";
import { ListUnits } from "../../../../src/modules/organization/application/use-cases/list-units.js";

const organizationId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";

describe('ListUnits Unit Tests', () => {
    it('uses default pagination', async () => {
        const queryRepositoryMock = {
            findById: vi.fn(),
            listUnits: vi.fn().mockResolvedValue({
                items: [],
                page: 1,
                pageSize: 20,
                totalItems: 0,
                totalPages: 0
            }),
        };

        const useCase = new ListUnits(queryRepositoryMock);

        await useCase.execute({ organizationId });
                
        expect(queryRepositoryMock.listUnits).toHaveBeenCalledTimes(1);
        expect(queryRepositoryMock.listUnits).toHaveBeenCalledWith({
            organizationId,
            page: 1,
            pageSize: 20,
        });
    });

    it('accepts custom pagination', async () => {
        const queryRepositoryMock = {
            findById: vi.fn(),
            listUnits: vi.fn().mockResolvedValue({
                items: [],
                page: 2,
                pageSize: 10,
                totalItems: 15,
                totalPages: 2
            }),
        };

        const useCase = new ListUnits(queryRepositoryMock);

        const result = await useCase.execute({
            organizationId,
            page: 2,
            pageSize: 10,
        });

        expect(queryRepositoryMock.listUnits).toHaveBeenCalledTimes(1);
        expect(queryRepositoryMock.listUnits).toHaveBeenCalledWith({
            organizationId,
            page: 2,
            pageSize: 10,
        });

        expect(result).toBeDefined();
        expect(result?.totalPages).toBe(2);
    });

    it.each([
        { page: 0, pageSize: 20 },
        { page: -1, pageSize: 20 },
        { page: 1.5, pageSize: 20 },
        { page: 1, pageSize: 0 },
        { page: 1, pageSize: 101 },
    ])("rejects invalid pagination: $page / $pageSize", async (pagination) => {
        const queryRepositoryMock = {
            findById: vi.fn(),
            listUnits: vi.fn(),
        };

        const useCase = new ListUnits(queryRepositoryMock);

        await expect(
            useCase.execute({ organizationId, ...pagination })
        ).rejects.toBeInstanceOf(Error);

        expect(queryRepositoryMock.listUnits).not.toHaveBeenCalled();
    });

    it('rejects an invalid organization ID', async () => {
        const queryRepositoryMock = {
            findById: vi.fn(),
            listUnits: vi.fn(),
        };

        const useCase = new ListUnits(queryRepositoryMock);

        await expect(
            useCase.execute({ organizationId: "invalid-id" })
        ).rejects.toMatchObject({
            code: "ORGANIZATION_ID_INVALID"
        });

        expect(queryRepositoryMock.listUnits).not.toHaveBeenCalled();
    });
});
