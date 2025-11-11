import type { Request, Response } from "express";
import type { TypedParamsRequest } from "../../types/request";
import type { Waifu } from "@prisma/client";

export default function waifuController(
	getAllWaifu: () => Promise<Waifu[]>,
	getWaifu: (id: string) => Promise<Waifu | null>,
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

	return { handleGetAllWaifu, handleGetWaifu };
}
