import { CatalogDomainError } from "@catalog/domain/errors/catalog-domain.error.js";

export class ServiceDuration {
    private constructor(public readonly value: number) {}

    static create(value: number): ServiceDuration {
        const isInvalid = !Number.isSafeInteger(value) || value <= 0 || value > 1440;

        if(isInvalid){
            throw new CatalogDomainError(
                "Service duration must be an integer between 1 and 1440 minutes",
                "INVALID_SERVICE_DURATION"
            );
        }

        return new ServiceDuration(value);
    } 
}