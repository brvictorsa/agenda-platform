import { beforeAll, describe, expect, it } from "vitest";
import { Organization } from "@organization/domain/organization.js";
import { Service } from "@catalog/domain/entities/service.js";
import { randomUUIDv7 } from "node:crypto";
import { ServiceStatus } from "@catalog/domain/value-objects/service-status.js";

const organizationId = "01a2d263-4f4e-7772-ae2d-2ca01b5c6124";
const serviceId      = "01a2d263-4f4e-7ec0-8f9e-3bfc45352871";

describe('Catalog: Service Unit Tests', () => {

    it('should creates a service with an organization', () => {
        const service = Service.create({
            id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
            organizationId,
            name: "Serviço Teste"
        });

        expect(service).not.toBeNull();
        expect(service.id).toBe("01a2d263-4f4e-7772-ae2d-2ca01b5c6124");
        expect(service.organizationId).toBe(organizationId);
        expect(service.name).toBe("Serviço Teste");
    });

    it('should rejects an invalid service id', () => {
        expect(() => {
            Service.create({
                id: "service-id",
                organizationId,
                name: "Serviço Teste"
            })
        }).toThrow("Service id must be a valid UUID");
    });

    it('should rejects an invalid organization id', () => {
        expect(() => {
            Service.create({
                id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
                organizationId: "organization-id",
                name: "Serviço Teste"
            })
        }).toThrow("Service organization id must be a valid UUID");
    });

    it('should rejects an invalid service name', () => {
        expect(() => {
            Service.create({
                id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
                organizationId: organizationId,
                name: " ",
            })
        }).toThrow("Service name must contain between 2 and 120 characters");
    });

    it('should rejects an invalid service name (lower than min size allowed)', () => {
        expect(() => {
            Service.create({
                id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
                organizationId: organizationId,
                name: "A",
            })
        }).toThrow("Service name must contain between 2 and 120 characters");
    });

    it('should rejects an invalid service name (greater than max size allowed)', () => {
        expect(() => {
            Service.create({
                id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
                organizationId: organizationId,
                name: "Service_UltraComprehensiveEnterpriseCloudInfrastructureManagementAndAutomatedOrchestrationPlatformModule_ProductionEnvironment_V2027",
            })
        }).toThrow("Service name must contain between 2 and 120 characters");
    });

    it('should activate an existing service', () => {
        const service = Service.create({
            id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
            organizationId,
            name: "Serviço Teste"
        });

        expect(service).not.toBeNull();
        expect(service.status).toBe(ServiceStatus.INACTIVE);

        service.activate();
        expect(service.status).toBe(ServiceStatus.ACTIVE);
    });

    it('should deactivate an existing active service', () => {
        const service = Service.create({
            id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
            organizationId,
            name: "Serviço Teste"
        });

        expect(service).not.toBeNull();        
        
        service.activate();
        service.deactivate();
        
        expect(service.status).toBe(ServiceStatus.INACTIVE);
    });

    it('should archives an existing service', () => {
        const service = Service.create({
            id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
            organizationId,
            name: "Serviço Teste"
        });

        expect(service).not.toBeNull();
        expect(service.status).toBe(ServiceStatus.INACTIVE);

        service.archive();
        expect(service.status).toBe(ServiceStatus.ARCHIVED);
    });

    it('should rejects an update on archived service', () => {
        const service = Service.create({
            id: "01a2d263-4f4e-7772-ae2d-2ca01b5c6124",
            organizationId,
            name: "Serviço Teste"
        });

        expect(service).not.toBeNull();
        expect(service.status).toBe(ServiceStatus.INACTIVE);

        service.archive();
        expect(service.status).toBe(ServiceStatus.ARCHIVED);

        expect(() => {
            service.rename("Nova descrição do serviço")
        }).toThrow("Archived services cannot be modified");
    });    
});

