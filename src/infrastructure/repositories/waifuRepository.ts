import type { Waifu } from "@prisma/client";
import type { DBRepository } from "../../types/repository";
import { prismaClient } from "../db/prisma/client";

export default function waifuRepository(): DBRepository<Waifu> {
	const findAll = async () => {
		return prismaClient.waifu.findMany();
	};

	const findById = async (id: string) => {
		return await prismaClient.waifu.findUnique({ where: { id } });
	};

	return { findAll, findById };
}
