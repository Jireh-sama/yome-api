import type { Waifu as WaifuPrisma } from "@prisma/client";
import type { Waifu as WaifuDomain } from "../../domain/entities/waifu";
import type { DBRepository } from "../../types/repository";
import { prismaClient } from "../db/prisma/client";

export default function waifuRepository(): DBRepository<
	WaifuPrisma,
	WaifuDomain
> {
	const findAll = async () => {
		return prismaClient.waifu.findMany();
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
