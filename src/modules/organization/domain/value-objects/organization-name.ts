import { DomainError } from "../../../../shared/domain/domain-error.js";

export class OrganizationName {

    private constructor(public readonly value: string) {}

    static create(value: string): OrganizationName {
        const normalized = value?.trim();
        const isInvalid = normalized.length < 2 || normalized.length > 120;

        if(isInvalid){
            throw new DomainError(
                "Organization name must contain between 2 and 120 characters",
                "ORGANIZATION_NAME_INVALID"
            );
        }

        return new OrganizationName(normalized);
    }

    public equals(other: OrganizationName): boolean {
        return this.value === other.value;
    }
}