import { ServiceRepository } from "@catalog/application/contracts/service-repository.js";
import { CatalogApplicationError } from "@catalog/application/errors/catalog-application.error.js";

export interface ActivateServiceInput {
    organizationId: string;
    serviceId: string;
}

export class ActivateService {
    constructor(
        private readonly serviceRepository: ServiceRepository,
    ) {}

    async execute(input: ActivateServiceInput): Promise<void> {
        const service = await this.serviceRepository.findById(input.organizationId, input.serviceId);

        if(!service){
            throw new CatalogApplicationError(
                "Service not found",
                "SERVICE_NOT_FOUND"
            );
        }

        service.activate();

        await this.serviceRepository.update(service);
    }
}