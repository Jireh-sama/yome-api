import { Router } from "express";
import waifuController from "../controllers/waifuController";
import waifuRepository from "../../infrastructure/repositories/waifuRepository";
import waifuUseCases from "../../app/use-cases/waifu";

const router = Router();
const repository = waifuRepository();

const { getAllWaifu, getWaifu, createWaifu, removeWaifu } =
	waifuUseCases(repository);

const controller = waifuController(
	getAllWaifu,
	getWaifu,
	createWaifu,
	removeWaifu,
);

router.get("/", controller.handleGetAllWaifu);
router.get("/:id", controller.handleGetWaifu);
router.post("/", controller.handleCreateWaifu);
router.delete("/:id", controller.handleRemoveWaifu);
export default router;
