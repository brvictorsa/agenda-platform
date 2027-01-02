/**
 * Valid application error codes for the Catalog bounded context.
 *
 * @export
 * @typedef {CatalogApplicationErrorCode}
 */
export type CatalogApplicationErrorCode =
    | "INVALID_PAGINATION"
    | "ORGANIZATION_NOT_FOUND"
    | "SERVICE_NOT_FOUND"
    | "SERVICE_OFFERING_NOT_FOUND"
    | "SERVICE_OFFERING_ALREADY_EXISTS"
    | "UNIT_NOT_FOUND"

/**
 * Base application error for the Catalog bounded context.
 * Encapsulates application specific business rule violations and invariant failures with a structured error code.
 *
 * @export
 * @class CatalogApplicationError
 * @typedef {CatalogApplicationError}
 * @extends {Error}
 */
export class CatalogApplicationError extends Error {
    constructor(message: string, public readonly code: CatalogApplicationErrorCode) {
        super(message);
        this.name = "CatalogApplicationError";
    }
}