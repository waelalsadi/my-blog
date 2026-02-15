import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    provider: "postgresql",
    url: env("DATABASE_URL"),
  },
});

function env(name: string): string {
  return process.env[name] || "";
}
