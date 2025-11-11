import type { Waifu } from "@prisma/client";
import type { DBRepository } from "../../types/repository";
import { isObjectIdValid } from "../../utils/utils";
import {
	InvalidInputError,
	NotFoundError,
} from "../../errors/ApplicationError";

export default function waifuUseCases(waifuRepository: DBRepository<Waifu>) {
	const getAllWaifu = async () => {
		const waifus = await waifuRepository.findAll();
		return waifus;
	};

	const getWaifu = async (id: string) => {
		if (!isObjectIdValid(id)) {
			throw new InvalidInputError(
				"The provided waifu ID is not a valid format.",
			);
		}

		const waifu = await waifuRepository.findById(id);

		if (!waifu) {
			throw new NotFoundError("No waifu found with the given ID.");
		}

		return waifu;
	};

	return { getAllWaifu, getWaifu };
}
