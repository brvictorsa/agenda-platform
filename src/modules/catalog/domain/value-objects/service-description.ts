import { CatalogDomainError } from "@catalog/domain/errors/catalog-domain.error.js";

export class ServiceDescription {
    private constructor(public readonly value: string | null) {}

    static create(value?: string | null): ServiceDescription {
        const normalized = value?.trim() || null;
        const isInvalid = normalized && normalized.length > 1000;

        if(isInvalid){
            throw new CatalogDomainError(
                "Service description cannot exceed 1000 characters",
                "INVALID_SERVICE_DESCRIPTION"
            );
        }

        return new ServiceDescription(normalized);
    } 
}