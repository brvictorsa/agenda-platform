import { describe, expect, it } from "vitest";
import { Organization } from "../../../../src/modules/organization/domain/organization.js";

const validOrganization = {
    id: "01a2c258-cd0d-7b36-93cc-6b429bf6c540",
    name: "Studio VSA",

    firstUnit: {
        id: "01a2c258-cd0d-74be-8c7c-6e4d32f5db31",
        name: "Unidade Centro",
        timezone: "America/Sao_Paulo"
    }
}

describe('Organization Unit Tests', () => {
    it("creates an organization with its first unit", () => {
        const organization = Organization.create(validOrganization);

        expect(organization).not.toBeNull();
        expect(organization.id).toBe("01a2c258-cd0d-7b36-93cc-6b429bf6c540");
        expect(organization.name.value).toBe("Studio VSA");
        expect(organization.getUnits()).toHaveLength(1);
        expect(organization.getUnits()[0].name.value).toBe("Unidade Centro");
    });

    it("rejects an invalid organization name", () => {
        expect(() =>
            Organization.create({
                ...validOrganization,
                name: " "
            })
        ).toThrow("Organization name must contain between 2 and 120 characters");
    });

    it("rejects an invalid unit name", () => {
        expect(() =>
            Organization.create({
                ...validOrganization,
                firstUnit: {
                    ...validOrganization.firstUnit,
                    name: ""
                }
            })
        ).toThrow("Unit name must contain between 2 and 120 characters");
    });
    
    it("rejects an invalid timezone", () => {
        expect(() =>
            Organization.create({
                ...validOrganization,
                firstUnit: {
                    ...validOrganization.firstUnit,
                    timezone: "Mars/Olympus"
                }
            })
        ).toThrow("Invalid IANA timezone");
    });

    it("rejects invalid UUIDs", () => {
        expect(() =>
            Organization.create({
                ...validOrganization,
                id: "organization-1"
            })
        ).toThrow("Identifiers must be valid UUID's");
    });
});