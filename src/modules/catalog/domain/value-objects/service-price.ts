import { CatalogDomainError } from "@catalog/domain/errors/catalog-domain.error.js";

export class ServicePrice {
    private constructor(public readonly value: string) {}

    static create(value: string): ServicePrice {
        const normalized = value?.trim();

        const onlyPositivesDecimalNumber = /^\d{1,12}(\.\d{1,2})?$/;
        const isValid = onlyPositivesDecimalNumber.test(normalized);

        if(!isValid){
            throw new CatalogDomainError(
                "Service price must be a non-negative decimal with up to 2 decimal places",
                "INVALID_SERVICE_PRICE"
            );
        }

        const [integer, decimal = ""] = normalized.split(".");
        const canonical = `${integer}.${decimal.padEnd(2, "0")}`;

        return new ServicePrice(canonical);
    }
}