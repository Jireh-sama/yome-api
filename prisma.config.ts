import { defineConfig, env } from "prisma/config";
import dotenv from "dotenv";

dotenv.config();
export default defineConfig({
	schema: "src/infrastructure/db/prisma/schema.prisma",
	migrations: {
		path: "src/infrastructure/db/prisma/migrations",
	},
	engine: "classic",
	datasource: {
		url: env("DATABASE_URL"),
	},
});
