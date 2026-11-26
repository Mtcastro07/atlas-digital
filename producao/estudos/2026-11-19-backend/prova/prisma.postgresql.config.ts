import { defineConfig } from "prisma/config";
export default defineConfig({
  schema: "esquema-postgresql/schema.prisma",
  datasource: { url: process.env.DATABASE_URL! },
});
