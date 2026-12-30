import Fastify from "fastify";
import { registerHealthRoutes } from "./routes/health.routes.js";
import { registerOrganizationRoutes } from "../../modules/organization/presentation/http/organization.routes.js";
import { registerUnitRoutes } from "../../modules/organization/presentation/http/unit.routes.js";
import { buildDependencies } from "../bootstrap/dependencies.js";

export async function buildApp() {
  const app = Fastify({
    logger: true
  });

  const dependencies = buildDependencies();

  await registerHealthRoutes(app);
  await registerOrganizationRoutes(app, dependencies.createOrganization);
  await registerUnitRoutes(app, dependencies.createUnit);

  return app;
}
