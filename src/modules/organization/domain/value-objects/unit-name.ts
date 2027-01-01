import { DomainError } from "../../../../shared/domain/domain-error.js";

export class UnitName {

    private constructor(public readonly value: string) {}

    static create(value: string): UnitName {
        const normalized = value?.trim();
        const isInvalid  = normalized.length < 2 || normalized.length > 120;

        if(isInvalid){
            throw new DomainError(
                "Unit name must contain between 2 and 120 characters",
                "UNIT_NAME_INVALID"
            );
        }

        return new UnitName(normalized);
    }

    public equals(other: UnitName): boolean {
        return this.value === other.value;
    }
}