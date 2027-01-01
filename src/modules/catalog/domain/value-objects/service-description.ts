import { DomainError } from "@shared/domain/domain-error.js";

export class ServiceDescription {
    private constructor(public readonly value: string) {}

    static create(value: string): ServiceDescription {
        const normalized = value?.trim();
        const isInvalid = normalized && normalized.length > 1000;

        if(isInvalid){
            throw new DomainError(
                "Service description cannot exceed 1000 characters",
                "SERVICE_DESCRIPTION_INVALID"
            );
        }

        return new ServiceDescription(normalized);
    } 
}