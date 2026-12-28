import { randomUUIDv7 } from "node:crypto";
import { Organization } from "../../domain/organization.js";
import type { OrganizationRepository } from "../contracts/organization-repository.js";

export interface CreateOrganizationUseCaseInput {
    name: string;

    firstUnit: {
        name: string;
        timezone: string;
    }
}

export interface CreateOrganizationUseCaseOutput {
    id: string;
    name: string;

    units: Array<{
        id: string;
        name: string;
        timezone: string;
    }>;

    createdAt: string;
}

export class CreateOrganizationUseCase {
    constructor(private readonly repository: OrganizationRepository) {}

    async execute(input: CreateOrganizationUseCaseInput): Promise<CreateOrganizationUseCaseOutput> {
        const organization = Organization.create({
            id: randomUUIDv7(),
            name: input.name,

            firstUnit: {
                id: randomUUIDv7(),
                name: input.firstUnit.name,
                timezone: input.firstUnit.timezone,
            }
        });

        await this.repository.create(organization);

        return {
            id: organization.id,
            name: organization.name.value,

            units: organization.getUnits().map(unit => ({
                id: unit.id,
                name: unit.name.value,
                timezone: unit.timezone.value 
            })),

            createdAt: organization.createdAt.toISOString(),
        };
    }
} 