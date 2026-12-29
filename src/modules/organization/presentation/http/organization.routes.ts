import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { DomainError } from "../../../../shared/domain/domain-error.js";
import type { Organization } from "../../domain/organization.js";
import type { CreateOrganizationUseCase } from "../../application/use-cases/create-organization.js";

// schema for request input validation
const createOrganizationSchema = z.object({
    name: z.string().min(2).max(120),

    firstUnit: z.object({
        name: z.string().min(2).max(120),
        timezone: z.string().min(1).max(100),
    }).strict(),
}).strict();

export async function registerOrganizationRoutes(
    app: FastifyInstance,
    createOrganization: CreateOrganizationUseCase
): Promise<void> {
    
    app.post("/organizations", async(req, reply) => {
        const parsed = createOrganizationSchema.safeParse(req.body);

        if(!parsed.success){
            return reply
                .status(400)
                .send({
                    error: "VALIDATION_ERROR",
                    details: z.treeifyError(parsed.error),
                });
        }

        try {
            const result = await createOrganization.execute(parsed.data);

            return reply.status(201).send(result);
        }
        catch(error) {
            if(error instanceof DomainError){
                return reply.status(422).send({
                    error: error.code,
                    message: error.message
                });
            }
        }
    });
}