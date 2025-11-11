import { z } from "zod/v4";

const envSchema = z.object({
	NODE_ENV: z
		.enum(["development", "production", "test"])
		.default("development"),
	PORT: z.coerce.number().default(3000),
	DATABASE_URL: z.coerce.string(),
	// Add more here when adding variables in env
});

let env: z.infer<typeof envSchema>;

try {
	// eslint-disable-next-line node/no-process-env
	env = envSchema.parse(process.env);
} catch (error) {
	if (error instanceof z.ZodError) {
		console.error(
			"Missing environment variables:",
			error.issues.flatMap((issue) => issue.path),
		);
	} else {
		console.error(error);
	}
	process.exit(1);
}

// eslint-disable-next-line node/no-process-env
export { env };
