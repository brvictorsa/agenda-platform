import type { ServiceStatus } from "@catalog/domain/value-objects/service-status.js";

export interface ListServicesQuery {
    organizationId: string;
    unitId?: string;
    status?: ServiceStatus;
    search?: string;
    page: number;
    pageSize: number;
}

export interface ServiceListItem {
    id: string;
    organizationId: string;
    name: string;
    description: string | null;
    status: ServiceStatus;
    createdAt: string;
    updatedAt: string;
    offerings: {
        id: string;
        unitId: string;
        price: string;
        durationMinutes: number;
        status: string;
    }[];
}

export interface PaginatedResult<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
}

export interface ServiceQueryRepository {    
    list(query: ListServicesQuery): Promise<PaginatedResult<ServiceListItem>>;
}