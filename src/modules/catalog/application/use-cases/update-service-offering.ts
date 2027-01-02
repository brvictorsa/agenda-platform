import { ServiceOfferingRepository } from "@catalog/application/contracts/service-offering-repository.js"; 
import { CatalogApplicationError } from "@catalog/application/errors/catalog-application.error.js";

interface UpdateServiceOfferingInput {
    organizationId: string;
    offeringId: string;
    price?: string;
    durationMinutes?: number;
}

export class UpdateServiceOffering {
    constructor(
        private readonly offeringRepository: ServiceOfferingRepository,
    ) {}

    async execute(input: UpdateServiceOfferingInput): Promise<void> {
        const offering = await this.offeringRepository.findById(
            input.organizationId,
            input.offeringId,
        );

        if (!offering) {
            throw new CatalogApplicationError(
                "Service offering not found.",
                "SERVICE_OFFERING_NOT_FOUND",
            );
        }

        if (input.price !== undefined)           offering.updatePrice(input.price);
        if (input.durationMinutes !== undefined) offering.updateDuration(input.durationMinutes);

        await this.offeringRepository.update(offering);
    }
}