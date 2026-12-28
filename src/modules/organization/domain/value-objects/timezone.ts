import { DomainError } from "../../../../shared/domain/domain-error.js";

export class Timezone {

    private constructor(public readonly value: string) {}

    static create(value: string): Timezone {
        const normalized = value?.trim();

        try {
            new Intl.DateTimeFormat("pt-BR", { timeZone: normalized });
        }
        catch {
            throw new DomainError(
                "Invalid IANA timezone",
                "TIMEZONE_INVALID"
            );
        }

        return new Timezone(normalized);
    }

    public equals(other: Timezone): boolean {
        return this.value === other.value;
    }
}