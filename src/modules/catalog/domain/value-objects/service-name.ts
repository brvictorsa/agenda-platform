import { CatalogDomainError } from "@catalog/domain/errors/catalog-domain.error.js";

export class ServiceName {
    private constructor(public readonly value: string) {}

    static create(value: string): ServiceName {
        const normalized = value?.trim();
        const isInvalid = normalized.length < 2 || normalized.length > 120;
        
        if(isInvalid){
            throw new CatalogDomainError(
                "Service name must contain between 2 and 120 characters",
                "INVALID_SERVICE_NAME"
            );
        }

        return new ServiceName(normalized);
    } 
}