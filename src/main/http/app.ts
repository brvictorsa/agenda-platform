import Fastify from "fastify";
import { registerHealthRoutes } from "./routes/health.routes.js";
import { registerOrganizationRoutes } from "../../modules/organization/presentation/http/organization.routes.js";
import { buildDependencies } from "../bootstrap/dependencies.js";

export async function buildApp() {
  const app = Fastify({
    logger: true
  });

  const dependencies = buildDependencies();

  await registerHealthRoutes(app);
  await registerOrganizationRoutes(app, dependencies.createOrganization);

  return app;
}
