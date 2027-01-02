import type { Service } from "@catalog/domain/entities/service.js";

export interface ServiceRepository {
    create(service: Service): Promise<void>;
    
    findById(organizationId: string, serviceId: string): Promise<Service | null>;

    update(service: Service): Promise<void>;
}