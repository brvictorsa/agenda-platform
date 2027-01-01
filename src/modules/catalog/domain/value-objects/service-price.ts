import { DomainError } from "@shared/domain/domain-error.js";

export class ServicePrice {
    private constructor(public readonly value: string) {}

    static create(value: string): ServicePrice {
        const normalized = value?.trim();

        const nonNegativeDecimalNumber = /^\d{1,12}(\.\d{1,2})?$/;
        const isInvalid = nonNegativeDecimalNumber.test(normalized);

        if(isInvalid){
            throw new DomainError(
                "Service price must be a non-negative decimal with up to 2 decimal places",
                "SERVICE_PRICE_INVALID"
            );
        }

        const [integer, decimal = ""] = normalized.split(".");
        const canonical = `${integer}.${decimal.padEnd(2, "0")}`;

        return new ServicePrice(canonical);
    }
}