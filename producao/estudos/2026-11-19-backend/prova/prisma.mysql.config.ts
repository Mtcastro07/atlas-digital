import { defineConfig } from "prisma/config";
export default defineConfig({
  schema: "esquema-mysql/schema.prisma",
  datasource: { url: process.env.DATABASE_URL! },
});
