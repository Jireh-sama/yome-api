import { Router } from "express";
import waifuController from "../controllers/waifuController";
import waifuRepository from "../../infrastructure/repositories/waifuRepository";
import waifuUseCases from "../../app/use-cases/waifu";

const router = Router();
const repository = waifuRepository();

const { getAllWaifu, getWaifu, createWaifu } = waifuUseCases(repository);

const controller = waifuController(getAllWaifu, getWaifu, createWaifu);

router.get("/", controller.handleGetAllWaifu);
router.get("/:id", controller.handleGetWaifu);
router.post("/", controller.handleCreateWaifu);

export default router;
