import type { ServiceOffering } from "@catalog/domain/entities/service-offering.js";

export interface ServiceOfferingRepository {
    create(offering: ServiceOffering): Promise<void>;

    findById(organizationId: string, offeringId: string): Promise<ServiceOffering | null>;

    findByServiceAndUnit(organizationId: string, serviceId: string, unitId: string): Promise<ServiceOffering | null>;

    update(offering: ServiceOffering): Promise<void>;
}