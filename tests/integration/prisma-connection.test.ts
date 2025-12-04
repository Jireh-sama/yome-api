import { afterAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";

describe("Prisma Connectivity", () => {
	const prismaClient = new PrismaClient();

	it("can connect and ping db", async () => {
		const result = await prismaClient.$runCommandRaw({ ping: 1 });
		expect(result).toHaveProperty("ok", 1);
	});

	afterAll(async () => {
		await prismaClient.$disconnect();
	});
});
