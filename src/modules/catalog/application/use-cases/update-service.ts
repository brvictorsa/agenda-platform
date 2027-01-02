import { ServiceRepository } from "@catalog/application/contracts/service-repository.js";
import { CatalogApplicationError } from "@catalog/application/errors/catalog-application.error.js";

export interface UpdateServiceInput {
    organizationId: string;
    serviceId: string;
    name?: string;
    description?: string | null;
}

export class UpdateService {
    constructor(
        private readonly serviceRepository: ServiceRepository,
    ) {}

    async execute(input: UpdateServiceInput): Promise<void> {
        const service = await this.serviceRepository.findById(input.organizationId, input.serviceId);

        if(!service){
            throw new CatalogApplicationError(
                "Service not found",
                "SERVICE_NOT_FOUND"
            );
        }

        if(input.name !== undefined) service.rename(input.name);
        if(input.description !== undefined) service.updateDescription(input.description);

        await this.serviceRepository.update(service);
    }
}