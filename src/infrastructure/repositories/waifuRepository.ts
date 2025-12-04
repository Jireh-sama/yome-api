import type { Waifu as WaifuPrisma } from "@prisma/client";
import type { Waifu as WaifuDomain } from "../../domain/entities/waifu";
import type { DBRepository } from "../../types/repository";
import { prismaClient } from "../db/prisma/client";
import { redisClient } from "../redis/client";

export default function waifuRepository(): DBRepository<
	WaifuPrisma,
	WaifuDomain
> {
	const findAll = async () => {
		const key = "waifus:all";
		const cached = await redisClient.get(key);
		if (cached) {
			return JSON.parse(cached);
		}

		const waifus = await prismaClient.waifu.findMany();

		await redisClient.set(key, JSON.stringify(waifus), { EX: 60 });

		return waifus;
	};

	const findById = async (id: string) => {
		return await prismaClient.waifu.findUnique({ where: { id } });
	};

	const create = async (data: WaifuDomain) => {
		return await prismaClient.waifu.create({ data });
	};

	const remove = async (id: string) => {
		return await prismaClient.waifu.delete({ where: { id } });
	};

	const update = async (id: string, data: Partial<WaifuDomain>) => {
		return await prismaClient.waifu.update({ where: { id }, data });
	};
	return { findAll, findById, create, remove, update };
}
