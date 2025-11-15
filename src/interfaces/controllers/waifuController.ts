import type { Request, Response } from "express";
import type { TypedBodyRequest, TypedParamsRequest } from "../../types/request";
import type { Waifu as WaifuPrisma } from "@prisma/client";
import type { Waifu as WaifuDomain } from "../../domain/entities/waifu";

export default function waifuController(
	getAllWaifu: () => Promise<WaifuPrisma[]>,
	getWaifu: (id: string) => Promise<WaifuPrisma>,
	createWaifu: (waifu: WaifuDomain) => Promise<WaifuPrisma>,
) {
	const handleGetAllWaifu = async (_req: Request, res: Response) => {
		const waifus = await getAllWaifu();
		res.json({ waifus });
	};

	const handleGetWaifu = async (
		req: TypedParamsRequest<{ id: string; rawr: string }>,
		res: Response,
	) => {
		const id = req.params.id;

		if (!id) {
			res.status(400);
			throw new Error("❌ 'id' is required to fetch a waifu");
		}

		const waifu = await getWaifu(id);

		res.json({ waifu });
	};

	const handleCreateWaifu = async (
		req: TypedBodyRequest<{ data: WaifuDomain }>,
		res: Response,
	) => {
		const { data } = req.body;

		if (!data) {
			res.status(400);
			throw new Error("❌ waifu data is required");
		}

		const waifu = await createWaifu(data);

		res.json({ message: `Waifu ${waifu.name} has been successfully created` });
	};

	return { handleGetAllWaifu, handleGetWaifu, handleCreateWaifu };
}
