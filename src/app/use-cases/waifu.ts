import type { Waifu as WaifuPrisma } from "@prisma/client";
import type { Waifu as WaifuDomain } from "../../domain/entities/waifu";
import type { DBRepository } from "../../types/repository";
import { isObjectIdValid } from "../../utils/utils";
import {
	CreationFailedError,
	InvalidInputError,
	NotFoundError,
} from "../../domain/errors/ApplicationError";
import {
	PatchWaifuSchema,
	WaifuSchema,
} from "../../domain/schemas/waifu.schema";
export default function waifuUseCases(
	waifuRepository: DBRepository<WaifuPrisma, WaifuDomain>,
) {
	const getAllWaifu = async () => {
		const waifus = await waifuRepository.findAll();
		return waifus;
	};

	const getWaifu = async (id: string) => {
		if (!isObjectIdValid(id)) {
			throw new InvalidInputError("Waifu ID is not a valid format.");
		}

		const waifu = await waifuRepository.findById(id);

		if (!waifu) {
			throw new NotFoundError("No waifu found with the given ID.");
		}

		return waifu;
	};

	const createWaifu = async (data: WaifuDomain) => {
		const result = WaifuSchema.safeParse(data);

		if (!result.success) {
			throw new InvalidInputError("Invalid waifu data format");
		}

		const waifu = await waifuRepository.create(result.data);

		if (!waifu) {
			throw new CreationFailedError("Failed to create waifu");
		}

		return waifu;
	};

	const removeWaifu = async (id: string) => {
		if (!isObjectIdValid(id)) {
			throw new InvalidInputError("Waifu ID is not a valid format.");
		}
		// Validate first if the data matches our schema
		const waifu = await waifuRepository.remove(id);
		return waifu;
	};

	const updateWaifu = async (id: string, data: Partial<WaifuDomain>) => {
		if (!isObjectIdValid(id)) {
			throw new InvalidInputError("Waifu ID is not a valid format.");
		}

		const result = PatchWaifuSchema.safeParse(data);
		if (!result.success) {
			throw new InvalidInputError("Invalid waifu data format");
		}

		const waifu = await waifuRepository.update(id, data);

		return waifu;
	};

	return { getAllWaifu, getWaifu, createWaifu, removeWaifu, updateWaifu };
}
