/**
 * Valid application error codes for the Catalog bounded context.
 *
 * @export
 * @typedef {CatalogApplicationErrorCode}
 */
export type CatalogApplicationErrorCode =
    | "CATALOG_ITEM_NOT_FOUND"
    | "INVALID_SERVICE_NAME"
    | "DUPLICATE_CATALOG_ITEM"
    | "INVALID_PRICE_FORMAT";    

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
    constructor(message: string, public readonly code: CatalogApplicationError) {
        super(message);
        this.name = "CatalogApplicationError";
    }
}