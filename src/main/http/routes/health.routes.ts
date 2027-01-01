import type { FastifyInstance } from "fastify";

export async function registerHealthRoutes(app: FastifyInstance, apiPrefix: string = "/api"): Promise<void> {
  app.get(`${apiPrefix}/health`, async () => ({
    status: "ok",
    service: "agenda-platform"
  }));
}
