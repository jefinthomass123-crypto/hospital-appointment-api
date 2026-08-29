import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",

  migrations: {
    seed: "node --loader ts-node/esm src/seed.ts",
  },

  datasource: {
    url: env("DATABASE_URL"),
  },
});