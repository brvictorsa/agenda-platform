import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { DomainError } from "@shared/domain/domain-error.js";

import { GetOrganization as GetOrganizationUseCase } from "@organization/application/use-cases/get-organization.js";
import { ListUnits as ListUnitsUseCase } from "@organization/application/use-cases/list-units.js";

const paramsSchema = z.object({
    organizationId: z.uuidv7(),
});

const paginationSchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(20),
}).strict();

interface QueryRoutesDependencies {
  getOrganization: GetOrganizationUseCase;
  listUnits: ListUnitsUseCase;
}

export async function registerOrganizationQueryRoutes(
    app: FastifyInstance,
    dependencies: QueryRoutesDependencies,
    apiPrefix: string = "/api"
) {

    app.get<{ Params: { organizationId: string } }>(
        `${apiPrefix}/organizations/:organizationId`,
        async (request, reply) => { 

            const params = paramsSchema.safeParse(request.params);

            if (!params.success) {
                return reply.code(400).send({
                    error: "VALIDATION_ERROR",
                    message: "Invalid organization ID.",
                });
            }

            try {
                const organization = await dependencies.getOrganization.execute({
                    organizationId: params.data.organizationId,
                });

                if (!organization) {
                    return reply.code(404).send({
                        error: "ORGANIZATION_NOT_FOUND",
                        message: "Organization not found.",
                    });
                }

                return reply.code(200).send(organization);
            } catch (error) {
                if (error instanceof DomainError) {
                    return reply.code(422).send({
                        error: error.code,
                        message: error.message,
                    });
                }

                request.log.error({ err: error }, "Failed to get organization");

                return reply.code(500).send({
                    error: "INTERNAL_SERVER_ERROR",
                    message: "An unexpected error occurred.",
                });
            }
        }
    );

    app.get<{
        Params: { organizationId: string };
        Querystring: { page?: string; pageSize?: string };
    }>(
        `${apiPrefix}/organizations/:organizationId/units`,
        async (request, reply) => {

            const params = paramsSchema.safeParse(request.params);
            const query = paginationSchema.safeParse(request.query);

            if (!params.success || !query.success) {
                return reply.code(400).send({
                    error: "VALIDATION_ERROR",
                    message: "Invalid organization ID or pagination parameters.",
                });
            }

            try {
                const result = await dependencies.listUnits.execute({
                    organizationId: params.data.organizationId,
                    page: query.data.page,
                    pageSize: query.data.pageSize,
                });

                if (!result) {
                    return reply.code(404).send({
                        error: "ORGANIZATION_NOT_FOUND",
                        message: "Organization not found.",
                    });
                }

                return reply.code(200).send(result);
            } catch(error) {
                if (error instanceof DomainError) {
                    return reply.code(422).send({
                        error: error.code,
                        message: error.message,
                    });
                }

                request.log.error({ err: error }, "Failed to list units");

                return reply.code(500).send({
                    error: "INTERNAL_SERVER_ERROR",
                    message: "An unexpected error occurred.",
                });
            }
        }
    );
}