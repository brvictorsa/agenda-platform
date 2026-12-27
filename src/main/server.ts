import { buildApp } from "./http/app.js";
import { env } from "../infrastructure/config/env.js";

const app = await buildApp();

try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error);
  process.exitCode = 1;
  await app.close();
}
