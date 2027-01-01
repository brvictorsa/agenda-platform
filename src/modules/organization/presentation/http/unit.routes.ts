import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { DomainError } from "@shared/domain/domain-error.js";
import { OrganizationNotFoundError } from "@organization/application/errors/organization-not-found.js";

import { CreateUnit as CreateUnitUseCase } from "@organization/application/use-cases/create-unit.js";

const paramsSchema = z.object({
    organizationId: z.uuidv7(),
});

const bodySchema = z.object({
    name: z.string().trim().min(2).max(120),
    timezone: z.string().trim().min(1),
}).strict();

export async function registerUnitRoutes(
    app: FastifyInstance,
    useCase: CreateUnitUseCase,
    apiPrefix: string = "/api"
) {
  
    app.post<{
        Params: { organizationId: string };
        Body:   { name: string; timezone: string };
    }>(`${apiPrefix}/organizations/:organizationId/units`, async (request, reply) => {
        
        const params = paramsSchema.safeParse(request.params);
        const body = bodySchema.safeParse(request.body);

        if (!params.success || !body.success) {
            return reply.code(400).send({
            error: "VALIDATION_ERROR",
            message: "Invalid request parameters or body.",
            });
        }

        try {
            const unit = await useCase.execute({
                organizationId: params.data.organizationId,
                name: body.data.name,
                timezone: body.data.timezone,
            });

            return reply.code(201).send(unit);
        } catch (error) {
            if (error instanceof OrganizationNotFoundError) {
                return reply.code(404).send({
                    error: error.code,
                    message: "Organization not found.",
                });
            }

            if (error instanceof DomainError) {
                return reply.code(422).send({
                    error: error.code,
                    message: error.message,
                });
            }

            request.log.error({ err: error }, "Failed to create unit");

            return reply.code(500).send({
                error: "INTERNAL_SERVER_ERROR",
                message: "An unexpected error occurred.",
            });
        }
    },
  );
}