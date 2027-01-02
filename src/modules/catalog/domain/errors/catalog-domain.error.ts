/**
 * Valid domain error codes for the Catalog bound context.
 *
 * @export
 * @typedef {CatalogDomainErrorCode}
 */
export type CatalogDomainErrorCode = 
    | "INVALID_DATE"    
    | "INVALID_SERVICE_DESCRIPTION"
    | "INVALID_SERVICE_DURATION"
    | "INVALID_SERVICE_NAME"
    | "INVALID_SERVICE_PRICE"
    | "SERVICE_ARCHIVED"
    | "UUID_INVALID"

/**
 * Base domain error for the Catalog bounded context.
 * Encapsulates domain-specific business rule violations and invariant failures with a structured error code.
 *
 * @export
 * @class CatalogDomainError
 * @typedef {CatalogDomainError}
 * @extends {Error}
 */
export class CatalogDomainError extends Error {
    constructor(message: string, public readonly code: CatalogDomainErrorCode) {
        super(message);
        this.name = "CatalogDomainError";
    }
}