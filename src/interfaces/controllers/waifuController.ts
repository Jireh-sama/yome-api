import type { Request, Response } from "express";
import type { TypedRequest } from "../../types/request";
import type { Waifu as WaifuPrisma } from "@prisma/client";
import type { Waifu as WaifuDomain } from "../../domain/entities/waifu";
import type { ParamsDictionary } from "express-serve-static-core";
import client from "../../infrastructure/redis/client";
interface WaifuController {
	getAllWaifu: () => Promise<WaifuPrisma[]>;
	getWaifu: (id: string) => Promise<WaifuPrisma>;
	createWaifu: (waifu: WaifuDomain) => Promise<WaifuPrisma>;
	removeWaifu: (id: string) => Promise<WaifuPrisma>;
	updateWaifu: (id: string, data: Partial<WaifuDomain>) => Promise<WaifuPrisma>;
}
export default function waifuController({
	getAllWaifu,
	getWaifu,
	createWaifu,
	removeWaifu,
	updateWaifu,
}: WaifuController) {
	const handleGetAllWaifu = async (_req: Request, res: Response) => {
		const key = "waifus";
		const cached = await client.get(key);
		if (cached) {
			return res.json({ source: "cache", waifus: JSON.parse(cached) });
		}

		const waifus = await getAllWaifu();
		await client.set(key, JSON.stringify(waifus));

		res.json({ waifus });
	};

	const handleGetWaifu = async (
		req: TypedRequest<{ id: string }>,
		res: Response,
	) => {
		const id = req.params.id;

		const waifu = await getWaifu(id);

		res.json({ waifu });
	};

	const handleCreateWaifu = async (
		req: TypedRequest<ParamsDictionary, { data: WaifuDomain }>,
		res: Response,
	) => {
		const { data } = req.body;

		if (!data) {
			res.status(400);
			throw new Error("❌ waifu data is required");
		}

		await createWaifu(data);

		res.status(201).json({ message: `Waifu has been successfully created` });
	};

	const handleRemoveWaifu = async (
		req: TypedRequest<{ id: string }>,
		res: Response,
	) => {
		const id = req.params.id;

		await removeWaifu(id);

		res.json({ message: `Waifu has been successfully removed` });
	};

	const handleUpdateWaifu = async (
		req: TypedRequest<{ id: string }, { data: Partial<WaifuDomain> }>,
		res: Response,
	) => {
		const id = req.params.id;
		const { data } = req.body;

		if (!id || !data) {
			throw new Error("❌ waifu id and data is required");
		}

		await updateWaifu(id, data);

		res.json({ message: `Waifu has been successfully updated` });
	};

	return {
		handleGetAllWaifu,
		handleGetWaifu,
		handleCreateWaifu,
		handleRemoveWaifu,
		handleUpdateWaifu,
	};
}
